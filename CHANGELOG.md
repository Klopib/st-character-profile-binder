# Changelog

All notable changes to the Character Profile Binder extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned

- API integration with SillyTavern settings endpoint
- Profile validation and error handling
- Profile switch animations
- Export/import bindings functionality
- Bulk binding operations
- Profile groups support

## [0.1.1] - 2026-02-04

### Fixed

- Stabilized profile switching timing to avoid interrupting user sends
- Synced profile bindings to the character editor when opened
- Switched storage to bind by profile id while displaying names in the UI
- Removed legacy ST_API shim and cleaned up imports

## [0.1.0] - 2024-01-XX

### Added

- Initial project structure and architecture
- Core modules:
  - Profile API wrapper (`src/api/profiles.js`)
  - Slash command wrapper (`src/api/commands.js`)
  - Character settings UI component (`src/ui/CharacterSettings.js`)
  - Status indicator component (`src/ui/StatusIndicator.js`)
  - Event handler for group chats (`src/core/EventHandler.js`)
  - Profile switching logic (`src/core/ProfileSwitcher.js`)
  - Structured logger (`src/utils/logger.js`)
  - Storage manager (`src/utils/storage.js`)
- Extension manifest and entry point
- Comprehensive JSDoc documentation
- ESLint and Prettier configuration
- Professional README with usage instructions
- MIT License

### Framework

- Event-driven architecture for group chat monitoring
- Singleton pattern for core components
- Persistent storage using SillyTavern's extension settings
- Modular file structure for maintainability

### Developer Experience

- JSDoc comments on all public APIs
- Error handling structure in place
- TODO comments for implementation guidance
- npm scripts for linting and formatting

## Version History

- **0.1.0** - Initial structure and framework (Current)

---

## Release Notes Template

### [X.Y.Z] - YYYY-MM-DD

#### Added

- New features

#### Changed

- Changes to existing functionality

#### Deprecated

- Soon-to-be removed features

#### Removed

- Removed features

#### Fixed

- Bug fixes

#### Security

- Security improvements
