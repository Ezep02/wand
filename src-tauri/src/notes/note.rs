use std::{
    cmp::Reverse,
    fs::{self, OpenOptions},
    io::{ErrorKind, Write},
    path::Path,
    time::{SystemTime, UNIX_EPOCH},
};

use uuid::Uuid;

use crate::{
    error::{Error, Result},
    names::{self, route_of, validate_name},
    notes::parser::read_note_metadata,
    types::{extensions::Extension, note::NoteInfo},
};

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
            modified: metadata.modified,
            favorite: metadata.favorite,
            pinned: metadata.pinned,
            tags: metadata.tags,
        });
    }

    files.sort_by_key(|f| Reverse(f.modified));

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
    writeln!(file, "created: {now}")?;
    writeln!(file, "modified: {now}")?;
    writeln!(file, "favorite: false")?;
    writeln!(file, "pinned: false")?;
    writeln!(file, "tags: []")?;
    writeln!(file, "archived: false")?;
    writeln!(file, "---")?;
    writeln!(file)?;

    Ok(NoteInfo {
        id,
        title: None,
        modified: now,
        favorite: false,
        pinned: false,
        tags: Vec::new(),
        project: None,
    })
}

pub fn read_note(base: &Path, name: &str) -> Result<String> {
    let path = route_of(base, name, Extension::Markdown)?;

    match fs::read_to_string(path) {
        Ok(content) => Ok(content),
        Err(e) if e.kind() == ErrorKind::NotFound => Err(Error::NotExist),
        Err(e) => Err(e.into()),
    }
}

pub fn save_note(base: &Path, name: &str, content: &str) -> Result<()> {
    let path = route_of(base, name, Extension::Markdown)?;

    let mut file = match OpenOptions::new().write(true).truncate(true).open(path) {
        Ok(file) => file,
        Err(e) if e.kind() == ErrorKind::NotFound => return Err(Error::NotExist),
        Err(e) => return Err(e.into()),
    };

    file.write_all(content.as_bytes())?;
    Ok(())
}

pub fn rename_note(base: &Path, name: &str, new: &str) -> Result<String> {
    let old_path = route_of(base, name, Extension::Markdown)?;
    let new_name = validate_name(new)?;
    let new_path = route_of(base, new_name, Extension::Markdown)?;

    if !old_path.try_exists()? {
        return Err(Error::NotExist);
    }

    if old_path == new_path {
        return Ok(new_name.to_string());
    }

    if new_path.try_exists()? {
        return Err(Error::AlreadyExist);
    }

    fs::rename(old_path, new_path)?;

    Ok(new_name.to_string())
}
