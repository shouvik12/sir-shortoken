// Get elements
const endpointInput = document.getElementById('endpoint');
const testBtn = document.getElementById('test-btn');
const saveBtn = document.getElementById('save-btn');
const ollamaStatusDot = document.getElementById('ollama-status');
const ollamaText = document.getElementById('ollama-text');

// Load saved settings
function loadSettings() {
  chrome.storage.sync.get(['endpoint'], (items) => {
    if (items.endpoint) {
      endpointInput.value = items.endpoint;
    }
  });
}

// Save settings
function saveSettings() {
  const endpoint = endpointInput.value;
  chrome.storage.sync.set({ endpoint }, () => {
    saveBtn.textContent = '✓ Saved';
    setTimeout(() => {
      saveBtn.textContent = 'Save';
    }, 2000);
  });
}

// Test Ollama connection
async function testConnection() {
  const endpoint = endpointInput.value;
  testBtn.disabled = true;
  testBtn.textContent = 'Testing...';
  
  try {
    // Try to connect to Ollama
    const response = await fetch(endpoint.replace('/api/generate', '') + '/api/tags', {
      method: 'GET',
    });
    
    if (response.ok) {
      const data = await response.json();
      
      // Check if qwen2.5:7b is available
      const hasModel = data.models && data.models.some(m => 
        m.name.includes('qwen2.5') && m.name.includes('7b')
      );
      
      if (hasModel) {
        ollamaStatusDot.classList.add('connected');
        ollamaStatusDot.classList.remove('error');
        ollamaText.textContent = 'Connected';
        testBtn.textContent = '✓ Connected';
      } else {
        ollamaStatusDot.classList.add('error');
        ollamaStatusDot.classList.remove('connected');
        ollamaText.textContent = 'No model';
        testBtn.textContent = '✗ No Model';
      }
    } else {
      throw new Error('Connection failed');
    }
  } catch (error) {
    console.error('Connection test failed:', error);
    ollamaStatusDot.classList.add('error');
    ollamaStatusDot.classList.remove('connected');
    ollamaText.textContent = 'Offline';
    testBtn.textContent = '✗ Offline';
  } finally {
    testBtn.disabled = false;
    setTimeout(() => {
      testBtn.textContent = 'Test Connection';
    }, 2000);
  }
}

// Check connection on load
function checkConnectionStatus() {
  const endpoint = endpointInput.value;
  
  fetch(endpoint.replace('/api/generate', '') + '/api/tags', {
    method: 'GET',
  })
    .then(response => {
      if (response.ok) {
        ollamaStatusDot.classList.add('connected');
        ollamaStatusDot.classList.remove('error');
        ollamaText.textContent = 'Connected';
        return response.json();
      } else {
        throw new Error('Connection failed');
      }
    })
    .catch(error => {
      console.error('Status check failed:', error);
      ollamaStatusDot.classList.add('error');
      ollamaStatusDot.classList.remove('connected');
      ollamaText.textContent = 'Offline';
    });
}

// Event listeners
testBtn.addEventListener('click', testConnection);
saveBtn.addEventListener('click', saveSettings);
endpointInput.addEventListener('change', () => {
  saveSettings();
  checkConnectionStatus();
});

// Initialize
loadSettings();
setTimeout(checkConnectionStatus, 500);

console.log('[Sir Shortoken] Popup loaded');
