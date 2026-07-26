// Detect if a message contains bullet points
function isBulletMessage(text) {
  const bulletPatterns = [
    /^[\s]*[-•*]\s/m,           // Starts with bullet
    /\n[\s]*[-•*]\s/,           // Has bullets on new lines
    /^[\s]*\d+\.\s/m            // Numbered list
  ];
  return bulletPatterns.some(pattern => pattern.test(text));
}

// Extract only the bullet content, excluding reasoning summary and Ledger
function extractBullets(text) {
  let cleaned = text;

  // Strip everything from "Sir Shortoken's Ledger" onward
  const ledgerIndex = cleaned.indexOf("Sir Shortoken's Ledger");
  if (ledgerIndex !== -1) {
    cleaned = cleaned.substring(0, ledgerIndex);
  }

  // Strip leading reasoning-summary line(s) before the first real bullet
  // Bullets start with -, •, *, or a number followed by a period
  const bulletStartMatch = cleaned.match(/^[\s\S]*?(?=^[\s]*[-•*]\s|^[\s]*\d+\.\s)/m);
  if (bulletStartMatch) {
    cleaned = cleaned.substring(bulletStartMatch[0].length);
  }

  return cleaned.trim();
}

// Find all Claude responses in the chat
function findClaudioResponses() {
  // Claude's response messages are in role="article" elements
  // They are explicitly labeled with "Claude responded:"
  const articles = document.querySelectorAll('[role="article"]');
  const claudeMessages = [];
  articles.forEach((article) => {
    const text = article.innerText || article.textContent;
    // Only include Claude's responses (they contain "Claude responded:")
    if (text && text.includes('Claude responded:')) {
      claudeMessages.push(article);
    }
  });
  console.log('[Sir Shortoken] Found', claudeMessages.length, 'Claude responses');
  return claudeMessages;
}

// Inject expand button into a message
function injectExpandButton(messageElement) {
  // Check if button already exists
  if (messageElement.querySelector('.shortoken-expand-btn')) {
    return;
  }

  // Get the raw text, then extract only the bullet content
  // (strips reasoning-summary line and Sir Shortoken's Ledger before sending to local model)
  const rawText = messageElement.innerText || messageElement.textContent;
  const textContent = extractBullets(rawText);
  
  // Create button container
  const buttonContainer = document.createElement('div');
  buttonContainer.className = 'shortoken-button-container';
  
  const expandBtn = document.createElement('button');
  expandBtn.className = 'shortoken-expand-btn';
  expandBtn.innerHTML = '✨ Expand to Prose';
  expandBtn.title = 'Convert bullets to readable prose using local model';
  
  buttonContainer.appendChild(expandBtn);
  
  // Append directly to the message element (at the end)
  messageElement.appendChild(buttonContainer);
  console.log('[Sir Shortoken] Injected button');
  
  // Handle button click
  expandBtn.addEventListener('click', async (e) => {
    console.log('[Sir Shortoken] Button clicked!');
    e.preventDefault();
    e.stopPropagation();
    
    await handleExpandClick(messageElement, expandBtn, textContent);
  });
  
  console.log('[Sir Shortoken] Added click listener to button');
}

// Handle expand button click
async function handleExpandClick(messageElement, button, bulletText) {
  // Update button state
  button.disabled = true;
  button.innerHTML = '⏳ Expanding...';
  button.classList.add('loading');
  
  try {
    console.log('[Sir Shortoken] Sending message to background script...');
    
    // Send message to background script
    const response = await chrome.runtime.sendMessage({
      action: 'expandBullets',
      bullets: bulletText
    });
    
    console.log('[Sir Shortoken] Got response:', response);
    
    if (response.success) {
      // Create prose element
      const proseContainer = document.createElement('div');
      proseContainer.className = 'shortoken-prose-container';
      
      const proseText = document.createElement('div');
      proseText.className = 'shortoken-prose-text';
      proseText.innerHTML = formatProseText(response.prose);
      
      // Add toggle button
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'shortoken-toggle-btn';
      toggleBtn.innerHTML = '← Back to Bullets';
      toggleBtn.addEventListener('click', () => {
        proseContainer.style.display = 'none';
        button.style.display = 'inline-block';
      });
      
      proseContainer.appendChild(toggleBtn);
      proseContainer.appendChild(proseText);
      
      // Insert prose after button
      button.parentNode.insertBefore(proseContainer, button.nextSibling);
      button.style.display = 'none';
      
      // Update button
      button.innerHTML = '✨ Expand to Prose';
      button.disabled = false;
      button.classList.remove('loading');
      
    } else {
      button.innerHTML = '❌ Error: ' + (response.error || 'Unknown error');
      button.classList.add('error');
      setTimeout(() => {
        button.innerHTML = '✨ Expand to Prose';
        button.disabled = false;
        button.classList.remove('error');
      }, 3000);
    }
  } catch (error) {
    console.error('[Sir Shortoken] Error expanding bullets:', error);
    button.innerHTML = '❌ Error: ' + error.message;
    button.classList.add('error');
    button.disabled = false;
    
    setTimeout(() => {
      button.innerHTML = '✨ Expand to Prose';
      button.classList.remove('error');
    }, 3000);
  }
}

// Format prose text with proper paragraphs
function formatProseText(prose) {
  // Split into paragraphs and wrap in <p> tags
  return prose
    .split('\n\n')
    .filter(para => para.trim())
    .map(para => `<p>${para.replace(/\n/g, '<br>')}</p>`)
    .join('');
}

// Observer to detect new messages
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    // Look for new message elements
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        // Check if it's a message element (article with Claude content)
        if (node.getAttribute && node.getAttribute('role') === 'article') {
          // Delay to ensure content is fully rendered
          setTimeout(() => {
            findClaudioResponses().forEach(msg => injectExpandButton(msg));
          }, 100);
        }
      }
    });
  });
});

// Start observing
function startObserving() {
  // Observe the root or any main chat container
  const chatContainer = document.querySelector('[role="main"]') || document.querySelector('.root') || document.body;
  if (chatContainer) {
    observer.observe(chatContainer, {
      childList: true,
      subtree: true,
      characterData: false
    });
    console.log('[Sir Shortoken] Observer started on:', chatContainer.tagName || 'body');
  }
}

// Initial scan for existing messages
function scanExistingMessages() {
  const messages = findClaudioResponses();
  messages.forEach(msg => injectExpandButton(msg));
  console.log('[Sir Shortoken] Scanned', messages.length, 'Claude messages');
}

// Wait for page to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    scanExistingMessages();
    startObserving();
  });
} else {
  scanExistingMessages();
  startObserving();
}

// Also scan periodically in case DOM structure is unusual
setInterval(scanExistingMessages, 2000);

console.log('[Sir Shortoken] Content script loaded');
