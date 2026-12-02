use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct NoteInfo {
    pub id: String,
    pub title: Option<String>,
    pub modified: u64,
    pub favorite: bool,
    pub pinned: bool,

    pub project: Option<String>,
    pub tags: Vec<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Note {
    pub info: NoteInfo,
    pub content: String,
    pub created: u64,
    pub archived: bool,
}

#[derive(Debug, Deserialize)]
pub struct NoteMetadata {
    pub id: String,
    pub title: Option<String>,
    pub created: u64,
    pub modified: u64,

    #[serde(default)]
    pub project: Option<String>,

    #[serde(default)]
    pub favorite: bool,

    #[serde(default)]
    pub pinned: bool,

    #[serde(default)]
    pub tags: Vec<String>,

    #[serde(default)]
    pub archived: bool,
}
