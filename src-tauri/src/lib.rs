use std::fs;

use tauri::Manager;

use crate::state::AppState;

mod cmd;
mod error;
mod names;
mod notes;
mod projects;
mod state;
mod types;

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let home = app.path().home_dir()?;
            let folder = if cfg!(debug_assertions) {
                "notes-dev"
            } else {
                "notes"
            };

            let notes_dir = home.join(folder);
            fs::create_dir_all(&notes_dir)?;
            app.manage(AppState { notes_dir });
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
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
