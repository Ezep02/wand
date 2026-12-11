use std::{path::PathBuf, sync::Mutex};

use fastembed::TextEmbedding;
use rusqlite::Connection;

pub struct AppState {
    pub notes_dir: PathBuf,
    pub db: Mutex<Connection>,
    pub model: Mutex<Option<TextEmbedding>>,
}
