# NEXUS Client

Rust-first Minecraft launcher starter built with Tauri 2 + Vite.

## Current scope
- Launcher UI concept with Minecraft-style scenic background.
- Two profile presets: `Vanilla` and `Visuals + Mods`.
- Local profile selection and basic settings UI.
- Rust backend skeleton for launcher commands.
- Microsoft sign-in is represented by a secure OAuth device-code flow **to be implemented**. No credentials or tokens are stored in the frontend.

## Important
This repository is a starter scaffold, not yet a complete launcher. It does not currently download Minecraft, authenticate Microsoft, install loaders/mods, or start the game. Those require the implementation steps below and testing against Mojang/Microsoft services.

## Prerequisites
- Rust stable
- Node.js 20+
- Tauri 2 prerequisites for your OS
- On Windows: Visual Studio C++ Build Tools and WebView2 Runtime

## Run in development
```bash
npm install
npm run tauri dev
```

## Build Windows executable
```bash
npm run tauri build
```
The installer/bundle output will be under `src-tauri/target/release/bundle/`.

## Planned implementation sequence
1. Microsoft OAuth device-code flow using MSAL-compatible endpoints; exchange Microsoft token for Xbox Live, XSTS, and Minecraft Services tokens; verify Java entitlement; resolve profile.
2. Download/version manifest and asset libraries; verify SHA-1 and sizes.
3. Install Fabric for Visuals + Mods profile; keep Vanilla profile clean and isolated.
4. Generate JVM arguments and launch the game process.
5. Build an in-game Fabric mod for HUD modules (FPS/Ping, CPS, keystrokes, armor, coordinates, potion effects, target/item HUD) with draggable layout editor.
6. Add safe update channel, crash logs, and profile backup.

## Performance principles
- Rust handles filesystem, process launching, hashing, and downloads.
- UI is static and lightweight; no always-running animated canvas.
- Keep launcher background effects CSS-only and respect reduced-motion.
- Game profiles have separate directories to avoid mod/config contamination.
