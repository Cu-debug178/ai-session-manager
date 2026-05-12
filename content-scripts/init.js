// AI Session Manager - Content Script Initialization
// Runs on chatgpt.com, claude.ai, gemini.google.com

(function () {
  const EXTRACTORS = {
    chatgpt: window.ChatGPTExtractor,
    claude: window.ClaudeExtractor,
    gemini: window.GeminiExtractor,
  };

  function getActiveExtractor() {
    const hostname = window.location.hostname;
    if (hostname.includes('chatgpt.com') || hostname.includes('chat.openai.com')) return EXTRACTORS.chatgpt;
    if (hostname.includes('claude.ai')) return EXTRACTORS.claude;
    if (hostname.includes('gemini.google.com')) return EXTRACTORS.gemini;
    return null;
  }

  async function saveSessionsToBackground(sessions) {
    chrome.runtime.sendMessage({ type: 'SAVE_SESSIONS_BATCH', sessions }).catch(() => {});
  }

  function init() {
    const extractor = getActiveExtractor();
    if (!extractor) return;

    // Initial extraction
    setTimeout(() => {
      const sessions = extractor.extractSessions();
      Navbar.init();
      Navbar.render(sessions);
      saveSessionsToBackground(sessions);

      // Observe DOM changes via MutationObserver
      extractor.observe((updatedSessions) => {
        Navbar.render(updatedSessions);
        saveSessionsToBackground(updatedSessions);
      });
    }, 1000);
  }

  // Init search keyboard shortcut
  SessionSearch.init();

  // Start after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
