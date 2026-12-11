use std::{path::PathBuf, thread};
use tauri::{AppHandle, Emitter, Manager};

use crate::{
    embeddings::embbeding::load_model, indexer::indexer::index_all_notes, state::AppState,
};

pub fn start_model_loading(handle: AppHandle, cache_dir: PathBuf) {
    thread::spawn(move || {
        let result = load_model(&cache_dir);

        match result {
            Ok(model) => {
                let state = handle.state::<AppState>();

                let mut slot = match state.model.lock() {
                    Ok(slot) => slot,
                    Err(error) => {
                        eprintln!("Error de mutex: {error}");
                        return;
                    }
                };

                *slot = Some(model);

                drop(slot);

                let _ = handle.emit("model-ready", ());
                println!("Modelo disponible.");

                if let Err(error) = index_all_notes(&state) {
                    eprintln!("Error indexando notas: {error}");
                }
            }

            Err(error) => {
                eprintln!("Error cargando modelo: {error}");

                let _ = handle.emit("model-error", error.to_string());
            }
        }
    });
}
