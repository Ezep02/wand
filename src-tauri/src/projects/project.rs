use uuid::Uuid;

use crate::{
    error::{Error, Result},
    names::{route_of, validate_name},
    projects::storage::{METADATA_FILE, now_secs, write_metadata},
    types::{
        extensions,
        project::{
            ProjectMetadata,
            ProjectStatus::{self},
            ProjectUpdate,
        },
    },
};

use std::{fs, io::ErrorKind, path::Path};

pub fn create_project(project_dir: &Path) -> Result<ProjectMetadata> {
    let id = Uuid::new_v4().to_string();
    let dir = project_dir.join(&id);
    fs::create_dir(&dir)?;

    let now = now_secs();
    let project = ProjectMetadata {
        id,
        name: None,
        status: ProjectStatus::default(),
        created_at: now,
        updated_at: now,
    };

    if let Err(e) = write_metadata(&dir, &project) {
        let _ = fs::remove_dir_all(&dir); // limpiar la carpeta huérfana
        return Err(e);
    }

    Ok(project)
}

pub fn find_project_metadata(project_dir: &Path, id: &str) -> Result<ProjectMetadata> {
    let path = route_of(project_dir, id, extensions::Extension::Folder)?;
    let metadata_path = path.join(METADATA_FILE);

    match fs::read_to_string(metadata_path) {
        Ok(content) => {
            let project = serde_json::from_str(&content)?;
            Ok(project)
        }
        Err(e) if e.kind() == ErrorKind::NotFound => Err(Error::ProjectNotExist),
        Err(e) => Err(e.into()),
    }
}

pub fn update_project(
    project_dir: &Path,
    id: &str,
    changes: ProjectUpdate,
) -> Result<ProjectMetadata> {
    let dir = project_dir.join(id);
    let path = dir.join(METADATA_FILE);

    let content = fs::read_to_string(&path)?;
    let mut metadata: ProjectMetadata = serde_json::from_str(&content)?;

    if let Some(name) = changes.name {
        metadata.name = name
            .map(|value| validate_name(&value).map(str::to_string))
            .transpose()?;
    }

    if let Some(status) = changes.status {
        metadata.status = status;
    }

    metadata.updated_at = now_secs();
    write_metadata(&dir, &metadata)?;

    Ok(metadata)
}

pub fn list_projects(project_dir: &Path) -> Result<Vec<ProjectMetadata>> {
    let mut projects: Vec<ProjectMetadata> = Vec::new();

    for entry in fs::read_dir(project_dir)? {
        let entry = entry?;

        // 1. Solo directorios (descarta archivos como "a.md")
        if !entry.file_type()?.is_dir() {
            continue;
        }

        // 2. No hay extensión que sacar: el nombre de la carpeta es el proyecto
        let name = entry.file_name().to_string_lossy().into_owned();

        // 3. Ignorar carpetas ocultas (.git, .trash, etc.)
        if name.starts_with('.') {
            continue;
        }

        let path = project_dir.join(name).join(METADATA_FILE);
        let content = fs::read_to_string(&path)?;
        let metadata: ProjectMetadata = serde_json::from_str(&content)?;

        projects.push(metadata);
    }

    projects.sort_by_key(|p| p.updated_at);

    Ok(projects)
}
