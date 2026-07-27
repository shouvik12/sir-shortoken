# Installation & Setup Guide

## Project Structure

Your extension is ready to install. Here's what you have:

```
sir-shortoken-extension/
├── manifest.json              ← Extension configuration (Chrome MV3)
├── content.js                 ← Detects bullets, adds UI buttons
├── background.js              ← Calls Ollama API
├── popup.html                 ← Extension popup interface
├── popup.js                   ← Popup functionality
├── styles.css                 ← Button & prose styling
├── generate_icons.py          ← Script that made the icons
├── icons/
│   ├── icon16.png             ← 16x16 icon
│   ├── icon48.png             ← 48x48 icon
│   └── icon128.png            ← 128x128 icon
├── README.md                  ← Full documentation
├── QUICKSTART.md              ← 60-second setup
├── MANIFEST_NOTES.md          ← Technical details
└── INSTALL.md                 ← This file
```

---

## What's Included

✅ **Full-featured extension** - detects bullets, adds buttons, displays prose
✅ **Connection status** - popup shows if Ollama is running
✅ **Settings management** - change endpoint, test connection
✅ **Professional styling** - gradient button, smooth animations
✅ **Error handling** - graceful fallbacks if Ollama offline
✅ **Icons** - 3 sizes for different contexts

---

## Pre-Installation Checklist

Before installing, verify you have:

- [ ] **Ollama running**
  ```bash
  ollama serve
  ```
  
- [ ] **qwen2.5:7b downloaded**
  ```bash
  ollama list | grep qwen2.5:7b
  ```
  
- [ ] **Chrome/Brave browser**
  - Chrome 90+
  - Brave 1.31+
  - Edge 90+

---

## Installation Steps

### Option A: Chrome (Recommended)

**1. Navigate to extensions page:**
```
chrome://extensions/
```

**2. Enable Developer Mode:**
- Toggle in top-right corner

**3. Load the extension:**
- Click "Load unpacked"
- Select `sir-shortoken-extension` folder
- Extension should appear in the list

**4. Verify installation:**
- ✓ Icon appears in toolbar
- ✓ Click icon → status shows (green dot = connected)
- ✓ Can see "Sir Shortoken" in extensions list

### Option B: Brave

Same as Chrome:
```
brave://extensions/
```

### Option C: Edge

Same process:
```
edge://extensions/
```

---

## First-Time Setup

**After installing:**

1. **Click extension icon** in toolbar
2. **Check status:**
   - Green dot = ✓ Ollama connected
   - Red dot = ✗ Ollama not running
3. **Verify endpoint:**
   - Should be: `http://127.0.0.1:11434`
   - Change if needed, click "Test Connection"
4. **Verify model:**
   - Should show: `qwen2.5:7b`
5. **Close popup**

---

## Test the Extension

1. **Go to Claude.ai**
2. **Send a message:**
   ```
   Sir Shortoken bullets: Explain OAuth 2.0
   ```
3. **Claude responds with bullets**
4. **You should see "✨ Expand to Prose" button**
5. **Click the button**
6. **Wait ~15 seconds**
7. **Prose appears below**

**If buttons don't appear:**
- Reload extension (chrome://extensions/ → toggle off/on)
- Refresh Claude.ai page (Cmd+R or Ctrl+R)
- Check console (F12 → Console tab)

---

## Troubleshooting

### Buttons Not Appearing

**Check 1: Is Ollama running?**
```bash
curl http://127.0.0.1:11434/api/tags
```
Should return JSON (not error).

**Check 2: Is extension loaded?**
- Go to chrome://extensions/
- Search for "Sir Shortoken"
- Toggle should be ON

**Check 3: Is Claude.ai showing bullets?**
- Ask Claude for bullets format
- Check if text contains `-` or `•` or `*`

**Solution:**
- Reload extension (toggle off/on)
- Refresh Claude.ai page
- Restart Ollama

### Expansion Says "Error"

**Most likely:** Ollama not running or model not loaded

**Solution:**
```bash
ollama serve
# In new terminal:
ollama list  # Verify qwen2.5:7b is there
```

**Check popup status:**
- Red dot = Ollama offline
- Blue dot = Ollama online but no model

### "Cannot Connect to Local Ollama"

**Check endpoint:**
- Click extension icon → check endpoint field
- Should be: `http://127.0.0.1:11434`
- Not `localhost` (sometimes they resolve differently)

**Test connection:**
```bash
curl http://127.0.0.1:11434/api/tags
```

If that works but extension says offline:
- Update endpoint in popup
- Click "Test Connection"
- Click "Save"

---

## Usage Tips

### Best Practices

✨ **Ask Claude for bullets:**
```
"Explain [topic] as bullet points"
"Sir Shortoken bullets: [topic]"
"Use bullet format"
```

✨ **Mix formats:**
- Read bullets when in a hurry
- Expand to prose when you need detail
- Toggle back and forth

✨ **Chain requests:**
- Ask for bullets on Topic A
- Expand to prose
- Ask for bullets on Topic B
- Expand both

### Keyboard Shortcuts (Coming)

- Tab to focus button
- Enter to expand
- Esc to cancel
- (Will add in v1.1)

### Performance

| Step | Time | Notes |
|------|------|-------|
| Detect bullets | <1s | Automatic |
| First expand | 20-30s | Loads model |
| Next expand | 10-15s | Model cached |
| Toggle back | <1s | Instant |

---

## Uninstalling

**To remove the extension:**
1. Go to `chrome://extensions/`
2. Find "Sir Shortoken"
3. Click "Remove"
4. Confirm deletion

**To fully uninstall:**
- Delete the `sir-shortoken-extension` folder
- Extension stays removed

---

## Updating

**To update with new features:**

1. **Check for updates** (download new version)
2. **Replace the extension folder**
3. **Go to chrome://extensions/**
4. **Click refresh icon** on the extension
5. **Done**

---

## Support & Troubleshooting

**Something not working?**

1. **Check README.md** - Common issues
2. **Check console** - F12 → Console tab
3. **Verify Ollama** - `ollama serve` running
4. **Verify model** - `ollama list` shows qwen2.5:7b
5. **Reload extension** - chrome://extensions/ toggle
6. **Restart everything** - Browser + Ollama

**Still stuck?**
- Check MANIFEST_NOTES.md for technical details
- Review content.js comments for how detection works
- Check background.js for API call format

---

## What's Next?

### After Installation ✓

1. **Use it!** Ask Claude for bullets and expand them
2. **Test performance** - Check timing on your machine
3. **Customize** - Modify styles.css for custom colors
4. **Provide feedback** - What works? What's missing?

### Future Features (Planned)

- [ ] Keyboard shortcuts (Tab, Enter, Esc)
- [ ] Custom expansion prompts
- [ ] Export to Markdown
- [ ] Batch expand
- [ ] Firefox support
- [ ] Settings persistence
- [ ] Dark mode detection
- [ ] Model selection in popup

---

## You're Ready! 🚀

1. **Ollama running:** ✓
2. **Model downloaded:** ✓
3. **Extension installed:** ✓
4. **Status showing:** ✓

**Now go to Claude.ai and ask for bullets.** ✨

Click expand and watch your local model transform them to prose in ~15 seconds.

---

**Questions?** See README.md for full docs.

**Want to contribute?** The code is open and modular. Easy to modify and extend.

**Enjoy your local prose expansion!**
