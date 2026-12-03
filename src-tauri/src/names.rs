use crate::{
    error::{Error, Result},
    types::extensions::Extension,
};
use std::path::{Path, PathBuf};

const MAX_SIZE: usize = 100;
pub const EXTENSION: &str = "md";

pub fn validate_name(name: &str) -> Result<&str> {
    let name = name.trim();

    if name.is_empty() {
        return Err(Error::InvalidName("no puede estar vacio"));
    }

    if name.chars().count() > MAX_SIZE {
        return Err(Error::InvalidName("es demasiado largo"));
    }

    if name.starts_with(".") {
        return Err(Error::InvalidName("no puede empezar con punto"));
    }

    if name.contains(['/', '\\', '\0']) {
        return Err(Error::InvalidName("contiene caracteres no permitidos"));
    }

    Ok(name)
}

pub fn route_of(base: &Path, name: &str, extension: Extension) -> Result<PathBuf> {
    let name = validate_name(name)?;

    Ok(base.join(format!("{name}{}", extension.as_str())))
}
