use std::{
    fs,
    path::Path,
    time::{SystemTime, UNIX_EPOCH},
};

use crate::{
    error::{Error, Result},
    types::note::NoteMetadata,
};

pub fn read_note_metadata(path: &Path) -> Result<NoteMetadata> {
    let content = fs::read_to_string(path)?;

    let content = content
        .strip_prefix("---\n")
        .or_else(|| content.strip_prefix("---\r\n"))
        .ok_or(Error::MissingFrontMatter)?;

    let metadata = content
        .split_once("\n---")
        .ok_or(Error::MissingFrontMatter)?
        .0;

    Ok(serde_yaml::from_str(metadata)?)
}

pub fn write_note_metadata(path: &Path, metadata: &NoteMetadata) -> Result<()> {
    let content = fs::read_to_string(path)?;

    let rest = content
        .strip_prefix("---\n")
        .or_else(|| content.strip_prefix("---\r\n"))
        .ok_or(Error::MissingFrontMatter)?;

    // Todo lo que viene después del "\n---" de cierre, tal cual está
    let after = rest.split_once("\n---").ok_or(Error::MissingFrontMatter)?.1;

    let yaml = serde_yaml::to_string(metadata)?; // ya termina en \n
    fs::write(path, format!("---\n{yaml}---{after}"))?;

    Ok(())
}

pub fn split_note(raw: &str) -> (Option<&str>, &str) {
    let Some(after_open) = raw
        .strip_prefix("---\n")
        .or_else(|| raw.strip_prefix("---\r\n"))
    else {
        return (None, raw);
    };
    let open_len = raw.len() - after_open.len();

    let is_eol = |c: char| c == '\r' || c == '\n';

    // primera linea posterior que sea exactamente `---`
    let mut offset = 0;
    for line in after_open.split_inclusive('\n') {
        let content = line.trim_end_matches(is_eol);
        if content == "---" {
            let header_end = open_len + offset + content.len();
            let rest = &raw[open_len + offset + line.len()..];

            // descartar una sola linea en blanco de separacion
            let body = rest
                .strip_prefix("\r\n")
                .or_else(|| rest.strip_prefix('\n'))
                .unwrap_or(rest);

            return (Some(&raw[..header_end]), body);
        }
        offset += line.len();
    }

    (None, raw)
}

pub fn join_note(header: &str, body: &str) -> String {
    format!("{header}\n\n{body}")
}

pub fn now_secs() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs()
}

pub fn default_header(id: &str, created_at: u64, updated_at: u64) -> String {
    format!(
        "---\nid: \"{id}\"\ntitle: null\ncreated_at: {created_at}\nupdated_at: {updated_at}\nfavorite: false\npinned: false\ntags: []\narchived: false\n---"
    )
}

pub fn touch_updated_at(header: &str, now: u64) -> String {
    header
        .lines()
        .map(|line| {
            if line.starts_with("updated_at:") {
                format!("updated_at: {now}")
            } else {
                line.to_string()
            }
        })
        .collect::<Vec<_>>()
        .join("\n")
}
