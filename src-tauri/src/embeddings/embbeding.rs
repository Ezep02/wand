use std::path::Path;

use fastembed::{EmbeddingModel, Result, TextEmbedding, TextInitOptions};

pub fn load_model(cache_dir: &Path) -> Result<TextEmbedding> {
    let model = TextEmbedding::try_new(
        TextInitOptions::new(EmbeddingModel::MultilingualE5Large)
            .with_show_download_progress(true)
            .with_cache_dir(cache_dir.to_path_buf()),
    )?;

    Ok(model)
}

pub fn embed_passages(model: &mut TextEmbedding, texts: &[String]) -> Result<Vec<Vec<f32>>> {
    let passages: Vec<String> = texts
        .iter()
        .map(|text| format!("passage: {}", text))
        .collect();

    model.embed(passages, None)
}

pub fn embed_query(model: &mut TextEmbedding, query: &str) -> Result<Vec<f32>> {
    let query = format!("query: {}", query);
    let mut embeddings = model.embed(vec![query], None)?;

    Ok(embeddings.remove(0))
}

pub fn cosine_similarity(a: &[f32], b: &[f32]) -> f32 {
    if a.len() != b.len() || a.is_empty() {
        return 0.0;
    }

    let dot_product: f32 = a.iter().zip(b.iter()).map(|(x, y)| x * y).sum();

    let norm_a: f32 = a.iter().map(|x| x * x).sum::<f32>().sqrt();

    let norm_b: f32 = b.iter().map(|x| x * x).sum::<f32>().sqrt();

    if norm_a == 0.0 || norm_b == 0.0 {
        return 0.0;
    }

    dot_product / (norm_a * norm_b)
}
