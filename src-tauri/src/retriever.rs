use crate::{
    embeddings::embbeding::embed_query,
    error::{Error, Result},
    state::AppState,
};

pub fn search_notes(state: &AppState, query: &str) -> Result<String> {
    let query_embedding = {
        let mut model_guard = state.model.lock().map_err(|e| Error::from(e.to_string()))?;

        let model = model_guard
            .as_mut()
            .ok_or_else(|| Error::Other("El modelo todavía no está disponible".to_string()))?;

        embed_query(model, query).map_err(|e| Error::Other(e.to_string()))?
    };

    // Mas adelante:
    // 1. Consultar embeddings en SQLite.
    // 2. Calcular similitud del coseno.
    // 3. Recuperar las notas más relevantes.

    Ok(format!(
        "Consulta recibida correctamente. Dimensiones del embedding: {}",
        query_embedding.len()
    ))
}
