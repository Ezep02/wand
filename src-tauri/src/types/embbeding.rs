use serde::Serialize;

pub struct Embedding {
    pub note_id: String,
    pub title: String,
    pub project_id: Option<String>,
    pub vector: Vec<f32>,
}

#[derive(Serialize)]
pub struct SearchResult {
    pub note_id: String,
    pub project_id: Option<String>,
    pub title: String,
    pub score: f32,
}
