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
