// Claude Session Extractor
// Targets claude.ai DOM structure

window.ClaudeExtractor = {
  site: 'claude',

  extractSessions() {
    const sessions = [];
    const items = document.querySelectorAll('a[href^="/chat/"]');
    items.forEach((el) => {
      const href = el.getAttribute('href');
      const titleEl = el.querySelector('.line-clamp-1, [class*="truncate"]');
      const title = titleEl ? titleEl.textContent.trim() : 'Untitled';
      sessions.push({
        id: href.replace('/chat/', ''),
        title,
        url: `https://claude.ai${href}`,
        site: 'claude',
        timestamp: Date.now(),
        summary: title.slice(0, 100),
      });
    });
    return sessions;
  },

  extractCurrentSession() {
    const match = window.location.pathname.match(/\/chat\/(.+)/);
    if (!match) return null;
    return {
      id: match[1],
      url: window.location.href,
      site: 'claude',
      timestamp: Date.now(),
    };
  },

  observe(callback) {
    const sidebar = document.querySelector('nav, [role="navigation"]');
    if (!sidebar) return;
    const observer = new MutationObserver(() => callback(this.extractSessions()));
    observer.observe(sidebar, { childList: true, subtree: true });
    return observer;
  },
};
