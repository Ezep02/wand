use crate::{
    database::database::list_embeddings,
    embeddings::embbeding::{cosine_similarity, embed_query},
    error::{Error, Result},
    state::AppState,
    types::embbeding::SearchResult,
};

const MIN_SCORE: f32 = 0.80; // piso absoluto: ajustalo midiendo con tus notas
const MIN_Z: f32 = 1.5; // desviaciones sobre el promedio
const MIN_NOTES_FOR_Z: usize = 10; // con menos notas la desviación es inestable
const MAX_RESULTS: usize = 3;

fn mean_std(scores: &[f32]) -> (f32, f32) {
    if scores.is_empty() {
        return (0.0, 0.0);
    }

    let n = scores.len() as f32;
    let mean = scores.iter().sum::<f32>() / n;
    let variance = scores.iter().map(|s| (s - mean).powi(2)).sum::<f32>() / n;

    (mean, variance.sqrt())
}

pub fn clean_query(query: &str) -> String {
    let cleaned = query
        .to_lowercase()
        .chars()
        .filter(|c| !matches!(c, '¿' | '?' | '¡' | '!'))
        .collect::<String>()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");

    if cleaned.is_empty() {
        query.trim().to_string()
    } else {
        cleaned
    }
}

pub fn search_notes(state: &AppState, query: &str) -> Result<Vec<SearchResult>> {
    let query_embedding = {
        let mut model_guard = state.model.lock().map_err(|e| Error::from(e.to_string()))?;

        let model = model_guard
            .as_mut()
            .ok_or_else(|| Error::Other("El modelo todavía no está disponible".to_string()))?;

        embed_query(model, query).map_err(|e| Error::Other(e.to_string()))?
    };

    // traer los embeddings guardados
    let embeddings = {
        let conn = state.db.lock().map_err(|e| Error::from(e.to_string()))?;
        list_embeddings(&conn).map_err(|e| Error::Other(e.to_string()))?
    };

    // puntuar cada nota contra la consulta
    let mut results: Vec<SearchResult> = embeddings
        .into_iter()
        .map(|e| SearchResult {
            score: cosine_similarity(&query_embedding, &e.vector),
            note_id: e.note_id,
            project_id: e.project_id,
            title: e.title,
        })
        .collect();

    // estadísticas sobre TODAS las notas, antes de filtrar
    let scores: Vec<f32> = results.iter().map(|r| r.score).collect();
    let (mean, std) = mean_std(&scores);
    let use_z = scores.len() >= MIN_NOTES_FOR_Z && std > 0.0;

    // quedarse solo con las que superan el piso y se despegan del resto
    results.retain(|r| r.score >= MIN_SCORE && (!use_z || (r.score - mean) / std >= MIN_Z));

    // ordenar de mayor a menor y cortar
    results.sort_by(|a, b| b.score.total_cmp(&a.score));
    results.truncate(MAX_RESULTS);

    Ok(results)
}
