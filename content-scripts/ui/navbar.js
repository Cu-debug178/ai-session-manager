// AI Session Manager - Navigation Bar
// Floating dot navigation on the right side of AI chat pages

window.Navbar = {
  container: null,
  dots: [],
  sessions: [],
  previewTimer: null,

  init() {
    if (this.container) return;
    this.container = document.createElement('div');
    this.container.className = 'ai-session-navbar';
    document.body.appendChild(this.container);
  },

  render(sessions) {
    this.sessions = sessions;
    if (!this.container) return;
    this.container.innerHTML = '';
    this.dots = [];

    sessions.forEach((session) => {
      const dot = document.createElement('div');
      dot.className = 'ai-session-dot';
      dot.dataset.sessionId = session.id;

      dot.addEventListener('mouseenter', () => {
        this.showPreview(dot, session);
      });
      dot.addEventListener('mouseleave', () => {
        this.hidePreview();
      });
      dot.addEventListener('click', () => {
        this.navigateTo(session);
      });

      this.container.appendChild(dot);
      this.dots.push(dot);
    });

    this.updateActiveDot();
  },

  updateActiveDot() {
    this.dots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.sessionId === this.getCurrentSessionId());
    });
  },

  getCurrentSessionId() {
    const extractor = window.ChatGPTExtractor || window.ClaudeExtractor || window.GeminiExtractor;
    if (!extractor) return null;
    const current = extractor.extractCurrentSession();
    return current ? current.id : null;
  },

  showPreview(dot, session) {
    this.hidePreview();
    const preview = document.createElement('div');
    preview.className = 'ai-session-preview';

    const time = session.timestamp
      ? new Date(session.timestamp).toLocaleString('zh-CN', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : '';

    preview.innerHTML = `
      <div class="ai-session-preview-title">${this._escape(session.title || 'Untitled')}</div>
      <div class="ai-session-preview-summary">${this._escape(session.summary || '')}</div>
      <div class="ai-session-preview-time">${time}</div>
    `;

    dot.appendChild(preview);
  },

  hidePreview() {
    const existing = document.querySelector('.ai-session-preview');
    if (existing) existing.remove();
  },

  navigateTo(session) {
    if (session.url) {
      window.location.href = session.url;
    }
  },

  destroy() {
    if (this.container) {
      this.container.remove();
      this.container = null;
    }
    this.dots = [];
    this.sessions = [];
  },

  _escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },
};
