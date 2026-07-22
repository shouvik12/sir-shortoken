# Manifest Configuration Notes

## Current Setup

The `manifest.json` is configured for **Chrome/Chromium MV3** (Manifest V3).

### Supported Browsers

✅ **Chrome** - Full support
✅ **Brave** - Full support  
✅ **Edge** - Full support
⏳ **Firefox** - Requires changes (see below)
❌ **Safari** - Would require different approach

---

## If You're Using Firefox

Firefox uses MV2, so some changes are needed:

### 1. Create `manifest_firefox.json`:

```json
{
  "manifest_version": 2,
  "name": "Sir Shortoken - Bullet Expander",
  "version": "1.0.0",
  "description": "Expand Claude's bullet responses to prose using local Ollama",
  
  "permissions": [
    "http://127.0.0.1:11434/*",
    "http://localhost:11434/*",
    "tabs",
    "webRequest"
  ],
  
  "background": {
    "scripts": ["background.js"]
  },
  
  "content_scripts": [
    {
      "matches": ["https://claude.ai/*"],
      "js": ["content.js"],
      "css": ["styles.css"]
    }
  ],
  
  "browser_action": {
    "default_popup": "popup.html",
    "default_title": "Sir Shortoken"
  }
}
```

### 2. Install on Firefox:

1. Open `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select the `manifest_firefox.json` file
4. Extension loads (will be temporary until you restart)

---

## Manifest V3 (Chrome) - Key Points

### Why MV3?
- Required for Chrome extensions since January 2023
- More secure and performant
- Better privacy controls

### Service Worker vs Background Script
- `background.service_worker` handles requests asynchronously
- Returns `true` from message listener to indicate async response
- Cleaner than old background pages

### Permissions Explained

| Permission | Why |
|-----------|-----|
| `activeTab` | Access current tab |
| `scripting` | Inject scripts (not needed, we use content scripts) |
| `webRequest` | Handle network requests |
| `host_permissions` | Specify exact sites we access |

### Host Permissions

```json
"host_permissions": [
  "https://claude.ai/*",        // Claude.ai domain
  "http://localhost:11434/*",   // Ollama (localhost)
  "http://127.0.0.1:11434/*"    // Ollama (IP)
]
```

We need both localhost and 127.0.0.1 because some systems resolve them differently.

---

## CORS Considerations

Since we're calling `localhost:11434` from a content script, make sure:

1. **Ollama has CORS enabled** (it does by default)
2. **Content script can make cross-origin requests** (Chrome allows localhost)
3. **No certificate issues** (using HTTP, not HTTPS)

If you get CORS errors:
- Check Ollama is running on correct port
- Verify endpoint in extension popup
- Check browser console for specific error

---

## Security Considerations

### What This Extension Does
✅ Read Claude chat content (text only)
✅ Make requests to localhost:11434
✅ Inject buttons and prose into the page
✅ Store settings locally

### What It Doesn't Do
❌ Send data to external servers
❌ Collect any analytics
❌ Store chat history
❌ Access other sites

### Why It's Safe
- All processing is local
- Ollama runs only on your machine
- No external API calls
- Source code is open/readable

---

## Troubleshooting Manifest Issues

### "Extension fails to load"
- Check manifest.json syntax (valid JSON?)
- Make sure all referenced files exist
- Check manifest_version matches your browser

### "Permission denied" errors
- Add required permissions to manifest
- Add site to `host_permissions`
- Check URLs are exact (include `/*/` for subpaths)

### "Content script won't inject"
- Check `matches` pattern is correct
- Verify `run_at` is appropriate
- Reload extension after manifest changes

### "Background script errors"
- Check background.js exists
- Verify message listener format
- Check console for specific errors

---

## Updating the Manifest

If you modify `manifest.json`:

1. Save the file
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension
4. Or disable/enable the extension

---

## Future Updates

If Chrome adds breaking changes:
- Will update manifest version
- Will update permissions structure
- Will update service worker approach

Check back here for updates.

---

## Questions?

The manifest is designed to be:
- ✅ Secure (minimal permissions)
- ✅ Fast (service worker)
- ✅ Compatible (works on all Chromium browsers)
- ✅ Private (no external calls)

If you understand web extensions, the manifest should make sense.
If not, just use it as-is—it's already configured correctly.
