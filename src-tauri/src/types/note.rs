use serde::{Deserialize, Serialize};
use serde_with::rust::double_option;

#[derive(Debug, Serialize, Deserialize)]
pub struct NoteInfo {
    pub id: String,
    pub title: Option<String>,
    pub updated_at: u64,
    pub created_at: u64,
    pub favorite: bool,
    pub pinned: bool,

    pub project: Option<String>,
    pub tags: Vec<String>,
}

#[derive(Debug, Deserialize, Serialize)]
pub struct NoteMetadata {
    pub id: String,
    pub title: Option<String>,
    pub created_at: u64,
    pub updated_at: u64,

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

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct NoteUpdate {
    #[serde(default, with = "double_option")]
    pub title: Option<Option<String>>,

    #[serde(default, with = "double_option")]
    pub project: Option<Option<String>>,

    pub favorite: Option<bool>,
    pub pinned: Option<bool>,
    pub archived: Option<bool>,
}
