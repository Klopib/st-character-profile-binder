# Character Profile Binder

> Automatically switch API connection profiles per character in SillyTavern group chats

[![Version](https://img.shields.io/badge/version-0.1.1-blue.svg)](https://github.com/Klopib/st-character-profile-binder)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 🎯 Problem

In SillyTavern group chats, users often want different characters to use different AI models or API configurations. Manually switching connection profiles between character responses is tedious and breaks immersion.

## ✨ Solution

Character Profile Binder automatically switches your API connection profile based on which character is speaking. Simply bind each character to a profile once, and the extension handles the rest.

### Key Features

- **🔗 Per-Character Bindings**: Assign a specific API profile to each character
- **🔄 Automatic Switching**: Seamless profile changes during group chats
- **👁️ Visual Indicators**: See which characters have profile bindings at a glance
- **💾 Persistent Storage**: Bindings are saved and restored across sessions
- **⚡ Event-Driven**: Efficient event-based triggering system

## 📦 Installation

### Manual Installation

1. Download or clone this repository
2. Copy the `st-character-profile-binder` folder to your SillyTavern `public/scripts/extensions/third-party/` directory
3. Restart SillyTavern or reload extensions
4. The extension will automatically initialize

### Path Example

```
SillyTavern/
└── public/
    └── scripts/
        └── extensions/
            └── third-party/
                └── st-character-profile-binder/
                    ├── index.js
                    ├── manifest.json
                    └── src/
```

## 🚀 Usage

### Basic Workflow

1. **Create Connection Profiles**
   - Set up your API connection profiles in SillyTavern settings
   - Example: "GPT-4", "Claude", "Local-LLM"

2. **Bind Characters to Profiles**
   - Open a character's settings panel
   - Find the "API Connection Profile" dropdown
   - Select the profile you want this character to use

3. **Use in Group Chats**
   - Start a group chat with multiple characters
   - When a character with a binding speaks, the extension automatically switches to their profile
   - Visual indicators show which characters have bindings

### Example Use Case

```
Group Chat Members:
- Alice (bound to "GPT-4" profile)
- Bob (bound to "Claude" profile)
- Charlie (no binding, uses current profile)

Chat Flow:
1. Alice speaks → Automatically switches to GPT-4
2. Bob speaks → Automatically switches to Claude
3. Charlie speaks → Uses whatever profile is currently active
```

## 🔧 Technical Details

### Architecture

```
st-character-profile-binder/
├── src/
│   ├── api/              # SillyTavern API interactions
│   │   ├── profiles.js   # Fetch available connection profiles
│   │   └── commands.js   # Execute slash commands (/profile)
│   ├── ui/               # User interface components
│   │   ├── CharacterSettings.js  # Profile binding dropdown
│   │   └── StatusIndicator.js    # Visual binding indicators
│   ├── core/             # Core logic
│   │   ├── EventHandler.js       # Group chat event listeners
│   │   └── ProfileSwitcher.js    # Profile switching logic
│   └── utils/            # Utilities
│       ├── logger.js     # Structured logging
│       └── storage.js    # Persistent storage
├── index.js              # Entry point
└── manifest.json         # Extension metadata
```

### Data Storage

Character bindings are stored in SillyTavern's extension settings:

```javascript
extension_settings.character_profile_binder = {
  bindings: {
    'character-id-1': 'GPT-4',
    'character-id-2': 'Claude',
  },
  version: '0.1.1',
};
```

### Event Flow

```
1. Character message event triggered
2. EventHandler detects the event
3. ProfileSwitcher checks for character binding
4. CommandAPI executes /profile switch command
5. StatusIndicator updates visual feedback
```

## 🛠️ Development

### Prerequisites

- Node.js 14.0.0 or higher (for linting/formatting)
- SillyTavern installation

### Setup

```bash
# Install dependencies
npm install

# Run linter
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check
```

### Code Style

- **ESLint**: Modern JavaScript (ES2021)
- **Prettier**: Consistent formatting
- **JSDoc**: Comprehensive documentation
- **Error Handling**: All async operations wrapped in try-catch

### Testing Checklist

- [ ] Profile binding persists after reload
- [ ] Profile switches correctly in group chats
- [ ] UI updates when switching characters
- [ ] Visual indicators display correctly
- [ ] No errors in console
- [ ] Works with various profile types

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow existing code style (use ESLint and Prettier)
4. Add JSDoc comments for new functions
5. Test thoroughly
6. Commit with descriptive messages
7. Push and create a Pull Request

### Reporting Issues

When reporting bugs, please include:

- SillyTavern version
- Extension version
- Steps to reproduce
- Console errors (if any)
- Expected vs actual behavior

## 📝 TODO

- [ ] Implement API calls to `/api/settings`
- [ ] Add profile validation UI
- [ ] Support for profile groups
- [ ] Export/import bindings
- [ ] Bulk binding operations
- [ ] Profile switch animations
- [ ] Integration with ST themes
- [ ] Performance optimizations for large character lists

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **SillyTavern Team**: For creating an extensible and powerful chat interface
- **ST Community**: For feedback and feature requests
- **Contributors**: Everyone who helps improve this extension

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/Klopib/st-character-profile-binder/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Klopib/st-character-profile-binder/discussions)
- **SillyTavern Discord**: Find help in the extensions channel

---

<p align="center">Made with ❤️ for the SillyTavern community</p>
