# Sir Shortoken - Browser Extension

Expand Claude's bullet responses to prose using a local Ollama model.

## What It Does

- **Detects bullet-formatted responses** from Claude in your chat
- **Adds an "Expand" button** below each bullet response
- **Converts to prose** using a local Qwen 2.5 7B model (~15 seconds)
- **Displays prose inline** in the chat interface
- **100% local processing** - no API calls, no privacy concerns

## Prerequisites

1. **Ollama running locally**
   ```bash
   OLLAMA_ORIGINS="chrome-extension://*" ollama serve
   ```
   The `OLLAMA_ORIGINS` flag allows the extension to call the local Ollama API (required for CORS).

2. **Qwen 2.5 7B model downloaded**
   ```bash
   ollama pull qwen2.5:7b
   ```

3. **Chrome/Chromium browser** (Firefox support coming soon)

## Installation

### 1. Clone/Download the Extension
```bash
git clone <repo> sir-shortoken-extension
cd sir-shortoken-extension
```

Or download the ZIP and extract it.

### 2. Load in Chrome

**Chrome:**
1. Open `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `sir-shortoken-extension` folder
5. Extension should now appear in your extensions list

**Brave:**
1. Open `brave://extensions/`
2. Follow same steps as Chrome

### 3. Verify Setup

1. Click the extension icon (should show "Sir Shortoken")
2. Check the status:
   - Green dot = Ollama connected
   - Red dot = Ollama offline
3. Make sure it shows `qwen2.5:7b` as available

## Usage

1. **Go to Claude.ai** and have a conversation
2. **Ask for information in bullet format**
   - E.g., "/bullets Explain OAuth 2.0"
3. **Claude responds with bullets**
4. **Click "✨ Expand to Prose"** button below the response
5. **Wait ~15 seconds** for the local model to expand
6. **Read the prose** version inline
7. **Click "← Back to Bullets"** to toggle back

## Configuration

Click the extension icon to:
- Change Ollama endpoint (default: `http://127.0.0.1:11434`)
- Test connection to Ollama
- View status

## File Structure

```
sir-shortoken-extension/
├── manifest.json          # Extension config
├── content.js             # Injects UI into Claude chat
├── background.js          # Handles Ollama API calls
├── popup.html             # Extension popup UI
├── popup.js               # Popup functionality
├── styles.css             # Button & prose styling
├── icons/                 # Extension icons (optional)
└── README.md             # This file
```

## Troubleshooting

### "Cannot connect to Ollama"
- Make sure Ollama is running with CORS enabled: `OLLAMA_ORIGINS="chrome-extension://*" ollama serve`
- Check endpoint in popup settings (should be `http://127.0.0.1:11434`)
- Try: `curl http://127.0.0.1:11434/api/tags`

### "No model" error
- Download model: `ollama pull qwen2.5:7b`
- Verify: `ollama list` (should show `qwen2.5:7b`)

### Buttons not appearing on Claude
- Reload the extension (toggle off/on in `chrome://extensions/`)
- Refresh Claude.ai page
- Check console for errors (F12)

### Expansion takes too long
- Normal: ~10-20 seconds on first run
- Subsequent expansions are cached by Ollama
- Model keeps loaded for 5 minutes by default

### Button appears but expansion fails
- Check Chrome console (F12 → Console tab)
- Verify Ollama is running
- Try clicking "Test Connection" in popup

## Performance

| Step | Time |
|------|------|
| Detect bullets | Instant |
| Load model (first time) | ~10-30s |
| Expand prose (subsequent) | ~10-15s |
| Display | <1s |

Model stays in memory for 5 minutes (configurable in Ollama).

## Limitations

- Only works on Claude.ai (not API/other sites)
- Requires local Ollama running (no cloud version)
- Chrome/Brave only (Firefox support planned)
- Requires ~5GB disk for qwen2.5:7b model

## Future Enhancements

- [ ] Firefox support
- [ ] Model selection in popup
- [ ] Custom prompt templates
- [ ] Export expanded prose to markdown
- [ ] Batch expand multiple messages
- [ ] Keyboard shortcuts
- [ ] Dark mode detection

## Support

**Issues?**
- Check troubleshooting section above
- Verify Ollama is running: `ollama serve`
- Check model is loaded: `ollama list`
- View console errors: F12 → Console

## Privacy

✅ **100% local processing**
- All text stays on your computer
- No API calls except to your local Ollama
- No tracking, no logging
- No data sent anywhere

## License

MIT

---

**Made by Sir Shortoken**

Transform your bullet points into prose. One click. Local. Fast.
