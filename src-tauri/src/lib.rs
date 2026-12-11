use std::{fs, sync::Mutex};

use crate::{model_loading::start_model_loading, state::AppState};
use tauri::Manager;

mod cmd;
mod database;
mod embeddings;
mod error;
mod indexer;
mod model_loading;
mod names;
mod notes;
mod projects;
mod retriever;
mod state;
mod types;

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let home = app.path().home_dir()?;
            let app_data_dir = app.path().app_data_dir()?;

            let folder = if cfg!(debug_assertions) {
                "notes-dev"
            } else {
                "notes"
            };

            let notes_dir = home.join(folder);
            fs::create_dir_all(&notes_dir)?;
            fs::create_dir_all(&app_data_dir)?;

            let db_path = app_data_dir.join("wand.db");
            let conn = database::database::init_db(&db_path)?;
            database::database::create_tables(&conn)?;

            // inicilizacion del state sin modelo
            app.manage(AppState {
                notes_dir,
                db: std::sync::Mutex::new(conn),
                model: Mutex::new(None),
            });

            // iniciar modelo en segundo plano
            start_model_loading(app.handle().clone(), app_data_dir.join("models"));

            println!("Base de datos inicializada correctamente");

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            cmd::create_project,
            cmd::update_project,
            cmd::find_project_metadata,
            cmd::list_projects,
            cmd::create_note,
            cmd::find_note_metadata,
            cmd::list_notes,
            cmd::update_note,
            cmd::save_note,
            cmd::read_note_content,
            cmd::search_notes,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
