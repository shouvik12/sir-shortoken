# Sir Shortoken - Quick Start Guide

## 60-Second Setup

### Step 1: Prepare Your System (2 minutes)

**Make sure Ollama is running:**
```bash
ollama serve
```

**Download the model:**
```bash
ollama pull qwen2.5:7b
```

Verify it's loaded:
```bash
ollama list
```

Should show: `qwen2.5:7b     latest    4.7 GB`

---

### Step 2: Install the Extension (1 minute)

**Chrome:**
1. Open `chrome://extensions/`
2. Toggle "Developer mode" ON (top right)
3. Click "Load unpacked"
4. Select the `sir-shortoken-extension` folder
5. ✓ Done

**You should see:**
- Extension appears in list
- Icon shows in browser toolbar

---

### Step 3: Test It (30 seconds)

1. **Click the extension icon** in toolbar
2. **Check status**
   - Green dot = Connected ✓
   - Red dot = Check Ollama is running
3. **Close popup**

---

### Step 4: Use It (30 seconds)

1. **Go to Claude.ai**
2. **Ask for bullets:**
   ```
   /bullets Explain how Git branching works
   ```
3. **Claude responds with bullets**
4. **Click "✨ Expand to Prose"**
5. **Wait ~15 seconds**
6. **Read the prose version**

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Buttons don't appear | Reload extension (toggle in chrome://extensions/) |
| Red dot in status | Make sure `ollama serve` is running |
| "No model" error | Run `ollama pull qwen2.5:7b` |
| Expansion fails | Check console (F12) for errors |

---

## That's It!

Your bullets are now expandable. 

**First expansion:** ~20-30s (model loads)
**Subsequent:** ~10-15s (model cached)

---

## Pro Tips

💡 **Ask Claude directly for bullets:**
```
"Please explain [topic] as bullet points only"
"/bullets [topic]"
```

💡 **Mix and match:**
- Read bullets if you're in a hurry
- Expand to prose if you need details
- Toggle back to bullets anytime

💡 **Keyboard shortcut** (coming soon):
- Focus expand button with Tab
- Press Enter to expand

---

## Performance

| Step | Time |
|------|------|
| Detect bullets | Instant |
| First expand | 20-30s |
| Next expand | 10-15s |
| Toggle back | Instant |

**Why is first expansion slow?**
Ollama loads the 4.7GB model into memory. Subsequent expansions are faster because it stays loaded.

---

## Still Stuck?

**Check these:**

1. Is Ollama running?
   ```bash
   curl http://127.0.0.1:11434/api/tags
   ```
   Should return JSON list of models

2. Is model loaded?
   ```bash
   ollama list | grep qwen2.5:7b
   ```
   Should show the model

3. Is extension loaded?
   - Go to `chrome://extensions/`
   - Should see "Sir Shortoken" in the list
   - Toggle should be ON

4. Check console (F12):
   - Click Console tab
   - Any error messages?
   - Should see "[Sir Shortoken] Content script loaded"

---

**Everything set up?** 

Go to Claude.ai and ask for bullets. Click expand. ✨

Enjoy your local prose expansion!
