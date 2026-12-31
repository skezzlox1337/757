use serde::Serialize;
use std::path::PathBuf;

#[derive(Serialize)]
struct AppInfo {
    app_name: &'static str,
    version: &'static str,
    backend: &'static str,
    microsoft_auth: &'static str,
}

#[tauri::command]
fn app_info() -> AppInfo {
    AppInfo {
        app_name: "NEXUS Client",
        version: env!("CARGO_PKG_VERSION"),
        backend: "Rust",
        microsoft_auth: "not_implemented_yet",
    }
}

#[derive(Serialize)]
struct Profile {
    id: &'static str,
    name: &'static str,
    minecraft_version: &'static str,
    loader: &'static str,
    description: &'static str,
    mods_enabled: bool,
}

#[tauri::command]
fn list_profiles() -> Vec<Profile> {
    vec![
        Profile {
            id: "vanilla",
            name: "Vanilla",
            minecraft_version: "1.21.1",
            loader: "Vanilla",
            description: "Чистый Minecraft без клиентских модификаций.",
            mods_enabled: false,
        },
        Profile {
            id: "visuals-mods",
            name: "Visuals + Mods",
            minecraft_version: "1.21.1",
            loader: "Fabric",
            description: "HUD, визуальные настройки и оптимизационные моды.",
            mods_enabled: true,
        },
    ]
}

#[tauri::command]
fn launcher_data_dir() -> Result<String, String> {
    let base = dirs_fallback();
    std::fs::create_dir_all(&base).map_err(|e| e.to_string())?;
    Ok(base.to_string_lossy().to_string())
}

fn dirs_fallback() -> PathBuf {
    #[cfg(target_os = "windows")]
    {
        std::env::var_os("APPDATA").map(PathBuf::from).unwrap_or_else(std::env::temp_dir).join("NEXUS")
    }
    #[cfg(not(target_os = "windows"))]
    {
        std::env::var_os("HOME").map(PathBuf::from).unwrap_or_else(std::env::temp_dir).join(".nexus")
    }
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![app_info, list_profiles, launcher_data_dir])
        .run(tauri::generate_context!())
        .expect("error while running NEXUS Client");
}
