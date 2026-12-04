use std::{
    cmp::Reverse,
    fs::{self, OpenOptions},
    io::{ErrorKind, Write},
    path::Path,
    sync::atomic::{AtomicU64, Ordering},
    time::{SystemTime, UNIX_EPOCH},
};

use uuid::Uuid;

use crate::{
    error::{Error, Result},
    names::{self, route_of, validate_name},
    notes::parser::{
        default_header, join_note, read_note_metadata, split_note, touch_updated_at,
        write_note_metadata,
    },
    projects::storage::now_secs,
    types::{
        extensions::{self, Extension},
        note::{NoteInfo, NoteMetadata, NoteUpdate},
    },
};

static TMP_COUNTER: AtomicU64 = AtomicU64::new(0);

pub fn list_notes(base: &Path) -> Result<Vec<NoteInfo>> {
    let mut files: Vec<NoteInfo> = Vec::new();

    for entry in fs::read_dir(base)? {
        let entry = entry?;

        if !entry.file_type()?.is_file() {
            continue;
        }

        let path = entry.path();

        if !path.extension().is_some_and(|ext| ext == names::EXTENSION) {
            continue;
        }

        let Some(stem) = path.file_stem() else {
            continue;
        };

        let name = stem.to_string_lossy().into_owned();

        if name.starts_with('.') {
            continue;
        }

        let metadata = read_note_metadata(&path)?;

        if metadata.archived {
            continue;
        }

        files.push(NoteInfo {
            id: metadata.id,
            project: metadata.project,
            title: metadata.title,
            updated_at: metadata.updated_at,
            created_at: metadata.created_at,
            favorite: metadata.favorite,
            pinned: metadata.pinned,
            tags: metadata.tags,
        });
    }

    files.sort_by_key(|f| Reverse(f.updated_at));

    Ok(files)
}

pub fn create_note(base: &Path) -> Result<NoteInfo> {
    let id = Uuid::new_v4().to_string();
    let path = route_of(base, &id, Extension::Markdown)?;

    let mut file = OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&path)?;

    let now = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs();

    writeln!(file, "---")?;
    writeln!(file, "id: \"{id}\"")?;
    writeln!(file, "title: null")?;
    writeln!(file, "created_at: {now}")?;
    writeln!(file, "updated_at: {now}")?;
    writeln!(file, "favorite: false")?;
    writeln!(file, "pinned: false")?;
    writeln!(file, "tags: []")?;
    writeln!(file, "archived: false")?;
    writeln!(file, "---")?;
    writeln!(file)?;

    Ok(NoteInfo {
        id,
        title: None,
        updated_at: now,
        created_at: now,
        favorite: false,
        pinned: false,
        tags: Vec::new(),
        project: None,
    })
}

pub fn save_note(base: &Path, id: &str, content: &str) -> Result<()> {
    let path = route_of(base, id, Extension::Markdown)?;

    let raw = match fs::read_to_string(&path) {
        Ok(raw) => raw,
        Err(e) if e.kind() == ErrorKind::NotFound => return Err(Error::NotExist),
        Err(e) => return Err(e.into()),
    };

    let now = now_secs();

    let header = match split_note(&raw).0 {
        Some(h) => touch_updated_at(h, now),
        None => {
            let created_at = fs::metadata(&path)
                .and_then(|m| m.created().or_else(|_| m.modified()))
                .ok()
                .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
                .map(|d| d.as_secs())
                .unwrap_or(now);
            default_header(id, created_at, now)
        }
    };

    let full = join_note(&header, content);

    let n = TMP_COUNTER.fetch_add(1, Ordering::Relaxed);
    let tmp = path.with_extension(format!("md.{}.{}.tmp", std::process::id(), n));

    let result = (|| -> std::io::Result<()> {
        let mut file = OpenOptions::new().write(true).create_new(true).open(&tmp)?;
        file.write_all(full.as_bytes())?;
        file.sync_all()?;
        fs::rename(&tmp, &path)
    })();

    if let Err(e) = result {
        let _ = fs::remove_file(&tmp); // limpieza archivo temporal
        return Err(e.into());
    }

    Ok(())
}

pub fn read_note_content(base: &Path, id: &str) -> Result<String> {
    let path = route_of(base, id, extensions::Extension::Markdown)?;

    let raw = match fs::read_to_string(&path) {
        Ok(raw) => raw,
        Err(e) if e.kind() == ErrorKind::NotFound => return Err(Error::NotExist),
        Err(e) => return Err(e.into()),
    };

    let (_, body) = split_note(&raw);
    Ok(body.to_string())
}

pub fn update_note(base: &Path, id: &str, changes: NoteUpdate) -> Result<NoteMetadata> {
    let path = route_of(base, id, extensions::Extension::Markdown)?;

    let mut metadata = read_note_metadata(&path)?;

    if let Some(title) = changes.title {
        metadata.title = title
            .map(|value| validate_name(&value).map(str::to_string))
            .transpose()?;
    }

    if let Some(project) = changes.project {
        metadata.project = project
            .map(|value| validate_name(&value).map(str::to_string))
            .transpose()?;
    }

    if let Some(favorite) = changes.favorite {
        metadata.favorite = favorite;
    }

    if let Some(pinned) = changes.pinned {
        metadata.pinned = pinned;
    }

    if let Some(archived) = changes.archived {
        metadata.archived = archived;
    }

    metadata.updated_at = now_secs();
    write_note_metadata(&path, &metadata)?;
    Ok(metadata)
}

pub fn find_note_metadata(base: &Path, id: &str) -> Result<NoteMetadata> {
    let path = route_of(base, id, extensions::Extension::Markdown)?;

    match fs::read_to_string(&path) {
        Ok(_) => {
            let metadata = read_note_metadata(&path)?;
            Ok(metadata)
        }
        Err(e) if e.kind() == ErrorKind::NotFound => Err(Error::ProjectNotExist),
        Err(e) => Err(e.into()),
    }
}
