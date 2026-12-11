use serde::{Serialize, Serializer};

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("La nota no existe")]
    NotExist,

    #[error("Ya existe una nota con ese nombre")]
    AlreadyExist,

    #[error("Nombre inválido: {0}")]
    InvalidName(&'static str),

    #[error(transparent)]
    Io(#[from] std::io::Error),

    #[error("Error al leer los metadatos: {0}")]
    Yaml(#[from] serde_yaml::Error),

    #[error("El archivo no tiene metadatos")]
    MissingFrontMatter,

    #[error("error de serialización: {0}")]
    Serde(#[from] serde_json::Error),

    #[error("El projecto no tiene metadatos")]
    ProjectNotExist,

    #[error("{0}")]
    Other(String),
}

impl Serialize for Error {
    fn serialize<S: Serializer>(&self, s: S) -> std::result::Result<S::Ok, S::Error> {
        s.serialize_str(&self.to_string())
    }
}

impl From<String> for Error {
    fn from(error: String) -> Self {
        Self::Other(error)
    }
}

pub type Result<T> = std::result::Result<T, Error>;
