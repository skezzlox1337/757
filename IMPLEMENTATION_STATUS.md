# Implementation status

## Implemented in this starter
- Rust/Tauri desktop application scaffold.
- Main launcher screen with generated Minecraft-themed artwork reference.
- Two profile choices: Vanilla and Visuals + Mods.
- Local profile switching.
- Microsoft login modal and safe-flow explanation (UI only).
- Rust commands for app metadata, profile listing, and app data directory.

## Not implemented yet (must not be represented as working)
- Microsoft OAuth device-code flow.
- Xbox Live / XSTS / Minecraft Services token exchange.
- Java Edition entitlement check and Minecraft profile lookup.
- Minecraft version manifest resolution and downloads.
- Fabric installation and mod dependency resolution.
- JVM argument generation and actual game process launch.
- In-game Fabric HUD mod and draggable HUD editor.
- Automatic update/signature verification.

## Security note
Never ask users to type Microsoft passwords into the launcher. Implement OAuth using the official device authorization flow and store refresh tokens only in the OS credential store (Windows Credential Manager / macOS Keychain / Secret Service), not plaintext config files.
