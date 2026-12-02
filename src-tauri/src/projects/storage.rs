use std::{
    fs,
    path::{Path, PathBuf},
    time::{SystemTime, UNIX_EPOCH},
};

use crate::{error::Result, names::validate_name, types::project::ProjectMetadata};

pub const METADATA_FILE: &str = "metadata.json";

pub fn resolve_base(notes_dir: &Path, project: Option<&str>) -> Result<PathBuf> {
    match project {
        Some(name) => {
            let name = validate_name(name)?;
            Ok(notes_dir.join(name))
        }

        None => Ok(PathBuf::from(notes_dir)),
    }
}

pub fn now_secs() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_secs()
}

pub fn write_metadata(dir: &Path, meta: &ProjectMetadata) -> Result<()> {
    let json = serde_json::to_string_pretty(meta)?;
    fs::write(dir.join(METADATA_FILE), json)?;
    Ok(())
}
