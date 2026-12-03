use serde::{Deserialize, Serialize};
use serde_with::rust::double_option;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ProjectStatus {
    #[default]
    Activo,
    Archivado,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProjectMetadata {
    pub id: String,
    pub name: Option<String>,
    pub status: ProjectStatus,
    pub created_at: u64,
    pub updated_at: u64,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct ProjectUpdate {
    #[serde(default, with = "double_option")]
    pub name: Option<Option<String>>,

    pub status: Option<ProjectStatus>,
}
