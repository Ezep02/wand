use std::path::PathBuf;

use tauri::State;

use crate::error::Result;
use crate::projects::storage::resolve_base;
use crate::state::AppState;
use crate::types::embbeding::SearchResult;
use crate::types::note::{NoteInfo, NoteMetadata, NoteUpdate};
use crate::types::project::{ProjectMetadata, ProjectUpdate};

fn base(state: &AppState, project: Option<String>) -> Result<PathBuf> {
    resolve_base(&state.notes_dir, project.as_deref())
}

#[tauri::command]
pub fn create_project(state: State<'_, AppState>) -> Result<ProjectMetadata> {
    crate::projects::project::create_project(&state.notes_dir)
}

#[tauri::command]
pub fn list_projects(state: State<'_, AppState>) -> Result<Vec<ProjectMetadata>> {
    crate::projects::project::list_projects(&state.notes_dir)
}

#[tauri::command]
pub fn update_project(
    state: State<'_, AppState>,
    id: String,
    changes: ProjectUpdate,
) -> Result<ProjectMetadata> {
    crate::projects::project::update_project(&state.notes_dir, &id, changes)
}

#[tauri::command]
pub fn find_project_metadata(state: State<'_, AppState>, id: String) -> Result<ProjectMetadata> {
    crate::projects::project::find_project_metadata(&state.notes_dir, &id)
}

#[tauri::command]
pub fn create_note(state: State<'_, AppState>, project: Option<String>) -> Result<NoteInfo> {
    let base = base(&state, project)?;
    crate::notes::note::create_note(&base)
}

#[tauri::command]
pub fn find_note_metadata(
    state: State<'_, AppState>,
    id: String,
    project: Option<String>,
) -> Result<NoteMetadata> {
    let base = base(&state, project)?;
    crate::notes::note::find_note_metadata(&base, &id)
}

#[tauri::command]
pub fn list_notes(state: State<'_, AppState>, project: Option<String>) -> Result<Vec<NoteInfo>> {
    let base = base(&state, project)?;
    crate::notes::note::list_notes(&base)
}

#[tauri::command]
pub fn update_note(
    state: State<'_, AppState>,
    id: String,
    changes: NoteUpdate,
    project: Option<String>,
) -> Result<NoteMetadata> {
    let base = base(&state, project)?;

    println!("Base: {:?}", base);
    crate::notes::note::update_note(&base, &id, changes)
}

#[tauri::command]
pub fn save_note(
    state: State<'_, AppState>,
    id: &str,
    project: Option<String>,
    content: &str,
) -> Result<()> {
    let base = base(&state, project)?;
    crate::notes::note::save_note(&base, id, content)
}

#[tauri::command]
pub fn read_note_content(
    state: State<'_, AppState>,
    id: &str,
    project: Option<String>,
) -> Result<String> {
    let base = base(&state, project)?;
    crate::notes::note::read_note_content(&base, id)
}

#[tauri::command]
pub fn search_notes(state: tauri::State<'_, AppState>, query: String) -> Result<Vec<SearchResult>> {
    let query = crate::retriever::clean_query(&query);
    crate::retriever::search_notes(&state, &query)
}
