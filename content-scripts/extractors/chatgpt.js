// ChatGPT Session Extractor
// Targets chatgpt.com DOM structure

window.ChatGPTExtractor = {
  site: 'chatgpt',

  extractSessions() {
    const sessions = [];
    const items = document.querySelectorAll('nav a[href^="/c/"]');
    items.forEach((el) => {
      const href = el.getAttribute('href');
      const titleEl = el.querySelector('[data-testid="conversation-title"], .truncate');
      const title = titleEl ? titleEl.textContent.trim() : 'Untitled';
      sessions.push({
        id: href.replace('/c/', ''),
        title,
        url: `https://chatgpt.com${href}`,
        site: 'chatgpt',
        timestamp: Date.now(),
        summary: title.slice(0, 100),
      });
    });
    return sessions;
  },

  extractCurrentSession() {
    const match = window.location.pathname.match(/\/c\/(.+)/);
    if (!match) return null;
    return {
      id: match[1],
      url: window.location.href,
      site: 'chatgpt',
      timestamp: Date.now(),
    };
  },

  observe(callback) {
    const nav = document.querySelector('nav');
    if (!nav) return;
    const observer = new MutationObserver(() => callback(this.extractSessions()));
    observer.observe(nav, { childList: true, subtree: true });
    return observer;
  },
};
