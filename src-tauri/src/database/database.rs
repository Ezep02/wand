use rusqlite::Connection;
use std::path::Path;

use crate::types::embbeding::Embedding;

pub fn init_db(path: &Path) -> Result<Connection, Box<dyn std::error::Error>> {
    if let Some(parent) = path.parent().filter(|p| !p.as_os_str().is_empty()) {
        std::fs::create_dir_all(parent)?;
    }

    let conn = Connection::open(path)?;
    conn.execute_batch("PRAGMA foreign_keys = ON;")?;

    Ok(conn)
}

pub fn create_tables(conn: &Connection) -> rusqlite::Result<()> {
    conn.execute_batch(
        "
        CREATE TABLE IF NOT EXISTS embeddings (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            project_id TEXT,
            embedding BLOB NOT NULL,
            model TEXT NOT NULL,
            content_hash TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );
        ",
    )?;

    Ok(())
}

pub fn save_embedding(
    conn: &Connection,
    note_id: &str,
    title: &str,
    project_id: &str,
    embedding: &[f32],
    model: &str,
    content_hash: &str,
) -> rusqlite::Result<()> {
    let embedding_bytes: Vec<u8> = embedding
        .iter()
        .flat_map(|value| value.to_le_bytes())
        .collect();

    conn.execute(
        "
        INSERT INTO embeddings (
            id,
            title,
            project_id,
            embedding,
            model,
            content_hash
        )
        VALUES (?1, ?2, ?3, ?4, ?5, ?6)

        ON CONFLICT(id)
        DO UPDATE SET
            title = excluded.title,
            project_id = excluded.project_id,
            embedding = excluded.embedding,
            model = excluded.model,
            content_hash = excluded.content_hash
        ",
        rusqlite::params![
            note_id,
            title,
            project_id,
            embedding_bytes,
            model,
            content_hash,
        ],
    )?;

    Ok(())
}

pub fn list_embeddings(conn: &Connection) -> rusqlite::Result<Vec<Embedding>> {
    let mut stmt = conn.prepare("SELECT id, project_id, embedding, title FROM embeddings")?;

    let rows = stmt.query_map([], |row| {
        let note_id: String = row.get(0)?;
        let project_id: Option<String> = row.get(1)?;
        let blob: Vec<u8> = row.get(2)?;
        let title: String = row.get(3)?;

        Ok(Embedding {
            note_id,
            project_id,
            vector: blob_to_vec(&blob),
            title,
        })
    })?;

    rows.collect()
}

fn blob_to_vec(blob: &[u8]) -> Vec<f32> {
    blob.chunks_exact(4)
        .map(|chunk| f32::from_le_bytes(chunk.try_into().unwrap()))
        .collect()
}
