// Configuration
const OLLAMA_ENDPOINT = 'http://127.0.0.1:11434/api/generate';
const MODEL = 'qwen2.5:7b';
const EXPANSION_PROMPT = `You are a technical writer. Convert these bullet points into well-written, coherent prose. Preserve ALL information. Use clear transitions. Write naturally.

BULLETS:
{BULLETS}

PROSE:`;

console.log('[Sir Shortoken BG] Service worker script starting...');

// Register message listener IMMEDIATELY - before anything else
console.log('[Sir Shortoken BG] Registering message listener...');

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Sir Shortoken BG] *** MESSAGE RECEIVED ***');
  console.log('[Sir Shortoken BG] Action:', request.action);
  
  if (request.action === 'expandBullets') {
    console.log('[Sir Shortoken BG] Starting expansion...');
    
    expandBullets(request.bullets)
      .then(result => {
        console.log('[Sir Shortoken BG] Expansion done, sending response');
        sendResponse(result);
      })
      .catch(error => {
        console.log('[Sir Shortoken BG] Expansion failed:', error.message);
        sendResponse({
          success: false,
          error: error.message
        });
      });
    
    return true;
  }
});

console.log('[Sir Shortoken BG] Message listener registered!');

// Expand bullets using local Ollama model
async function expandBullets(bulletText) {
  try {
    // Prepare the prompt
    const prompt = EXPANSION_PROMPT.replace('{BULLETS}', bulletText);
    
    console.log('[Sir Shortoken BG] Request details:');
    console.log('[Sir Shortoken BG] Endpoint:', OLLAMA_ENDPOINT);
    console.log('[Sir Shortoken BG] Model:', MODEL);
    console.log('[Sir Shortoken BG] Prompt length:', prompt.length);
    
    // Call Ollama API with minimal headers
    const response = await fetch(OLLAMA_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: prompt,
        stream: false
      })
    });
    
    console.log('[Sir Shortoken BG] Response status:', response.status);
    console.log('[Sir Shortoken BG] Response headers:', response.headers);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('[Sir Shortoken BG] Error response body:', errorText);
      throw new Error(`Ollama API error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (!data.response) {
      throw new Error('No response from Ollama model');
    }
    
    console.log('[Sir Shortoken BG] Expansion successful, response length:', data.response.length);
    
    return {
      success: true,
      prose: data.response.trim()
    };
    
  } catch (error) {
    console.error('[Sir Shortoken BG] Error:', error);
    
    // Check if it's a connection error
    if (error.message.includes('Failed to fetch')) {
      return {
        success: false,
        error: 'Cannot connect to local Ollama. Make sure Ollama is running on http://127.0.0.1:11434'
      };
    }
    
    return {
      success: false,
      error: error.message
    };
  }
}

console.log('[Sir Shortoken] Background service worker fully loaded');
