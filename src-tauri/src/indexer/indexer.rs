use std::path::Path;

use fastembed::EmbeddingModel;
use rusqlite::Connection;
use sha2::{Digest, Sha256};

use crate::{
    database::database::save_embedding,
    notes::note::{list_notes, read_note_content},
    projects::{project::list_projects, storage::resolve_base},
    state::AppState,
};

pub fn index_all_notes(state: &AppState) -> Result<(), Box<dyn std::error::Error>> {
    index_notes(&state.notes_dir, state)?;
    Ok(())
}

fn index_notes(base: &Path, state: &AppState) -> Result<(), Box<dyn std::error::Error>> {
    let projects = list_projects(base)?;

    for project in projects.iter() {
        let path = resolve_base(base, Some(&project.id))?;
        let notes = list_notes(&path)?;

        for note in notes.iter() {
            let content = read_note_content(&path, &note.id)?;

            let Some(title) = &note.title else {
                continue;
            };

            index_note(state, &project.id, &note.id, title, &content)?;
        }
    }

    Ok(())
}

fn index_note(
    state: &AppState,
    project_id: &str,
    note_id: &str,
    title: &str,
    content: &str,
) -> Result<(), Box<dyn std::error::Error>> {
    let hash = calculate_hash(&format!("{title}\n{content}"));

    let stored_hash = {
        let conn = state.db.lock().map_err(|e| format!("Error SQLite: {e}"))?;
        get_note_hash(&conn, project_id, note_id)?
    };

    if stored_hash.as_ref() == Some(&hash) {
        println!("La nota ya está actualizada");
        return Ok(());
    }

    // generar embedding.
    let embedding = {
        let mut model_guard = state
            .model
            .lock()
            .map_err(|e| format!("Error modelo: {e}"))?;

        let model = model_guard
            .as_mut()
            .ok_or("El modelo todavía no está disponible")?;

        let texts = vec![format!("{title}\n{content}")];

        crate::embeddings::embbeding::embed_passages(model, &texts)?
    };

    println!("new embedding: {:?}\n", embedding);

    // guardar en sqlite.
    {
        let conn = state.db.lock().map_err(|e| format!("Error SQLite: {e}"))?;
        save_embedding(
            &conn,
            note_id,
            title,
            project_id,
            &embedding[0],
            &EmbeddingModel::MultilingualE5Small.to_string(),
            &hash,
        )?;
    }

    Ok(())
}

pub fn calculate_hash(content: &str) -> String {
    let mut hasher = Sha256::new();
    hasher.update(content.as_bytes());

    format!("{:x}", hasher.finalize())
}

fn get_note_hash(
    conn: &Connection,
    project_id: &str,
    note_id: &str,
) -> rusqlite::Result<Option<String>> {
    let result = conn.query_row(
        "
        SELECT content_hash
        FROM embeddings
        WHERE project_id = ?1 AND id = ?2
        ",
        rusqlite::params![project_id, note_id],
        |row| row.get(0),
    );

    match result {
        Ok(hash) => Ok(Some(hash)),
        Err(rusqlite::Error::QueryReturnedNoRows) => Ok(None),
        Err(error) => Err(error),
    }
}
