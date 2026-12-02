pub enum Extension {
    Markdown,
    Json,
    Folder,
}

impl Extension {
    pub fn as_str(&self) -> &'static str {
        match self {
            Extension::Folder => "",
            Extension::Markdown => ".md",
            Extension::Json => ".json",
        }
    }
}
