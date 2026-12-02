use std::{fs, path::Path};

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
