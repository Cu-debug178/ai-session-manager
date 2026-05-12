// Gemini Session Extractor
// Targets gemini.google.com DOM structure

window.GeminiExtractor = {
  site: 'gemini',

  extractSessions() {
    const sessions = [];
    const items = document.querySelectorAll('[role="tabpanel"] a[href^="/app/"], .recent-item a');
    items.forEach((el) => {
      const href = el.getAttribute('href');
      const titleEl = el.querySelector('[class*="title"], .recent-title');
      const title = titleEl ? titleEl.textContent.trim() : 'Untitled';
      sessions.push({
        id: href.replace('/app/', ''),
        title,
        url: `https://gemini.google.com${href}`,
        site: 'gemini',
        timestamp: Date.now(),
        summary: title.slice(0, 100),
      });
    });
    return sessions;
  },

  extractCurrentSession() {
    const match = window.location.pathname.match(/\/app\/(.+)/);
    if (!match) return null;
    return {
      id: match[1],
      url: window.location.href,
      site: 'gemini',
      timestamp: Date.now(),
    };
  },

  observe(callback) {
    const sidebar = document.querySelector('[role="tabpanel"], [class*="sidebar"]');
    if (!sidebar) return;
    const observer = new MutationObserver(() => callback(this.extractSessions()));
    observer.observe(sidebar, { childList: true, subtree: true });
    return observer;
  },
};
