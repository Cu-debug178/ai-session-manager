// AI Session Manager - Search Module
// Keyboard-triggered search overlay for sessions

window.SessionSearch = {
  overlay: null,
  active: false,

  init() {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        this.toggle();
      }
      if (e.key === 'Escape' && this.active) {
        this.hide();
      }
    });
  },

  toggle() {
    this.active ? this.hide() : this.show();
  },

  async show() {
    if (this.overlay) return;
    this.active = true;

    this.overlay = document.createElement('div');
    this.overlay.className = 'ai-session-search-overlay';
    this.overlay.innerHTML = `
      <div class="ai-session-search-box">
        <input type="text" class="ai-session-search-input" placeholder="搜索会话..." autofocus>
        <div class="ai-session-search-results"></div>
      </div>
    `;

    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.hide();
    });

    document.body.appendChild(this.overlay);

    const input = this.overlay.querySelector('.ai-session-search-input');
    input.addEventListener('input', () => this.onInput(input.value));
    setTimeout(() => input.focus(), 50);
  },

  hide() {
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
    this.active = false;
  },

  async onInput(query) {
    const resultsContainer = this.overlay.querySelector('.ai-session-search-results');
    if (!query.trim()) {
      resultsContainer.innerHTML = '';
      return;
    }

    try {
      const results = await chrome.storage.local.get('sessions');
      const sessions = (results.sessions || []).filter((s) => {
        const q = query.toLowerCase();
        return (
          (s.title && s.title.toLowerCase().includes(q)) ||
          (s.summary && s.summary.toLowerCase().includes(q)) ||
          (s.content && s.content.toLowerCase().includes(q))
        );
      });
      this.renderResults(sessions, query);
    } catch (err) {
      resultsContainer.innerHTML = '<div class="ai-session-search-result">搜索失败</div>';
    }
  },

  renderResults(results, query) {
    const container = this.overlay.querySelector('.ai-session-search-results');
    if (results.length === 0) {
      container.innerHTML = '<div class="ai-session-search-result" style="color:#999">未找到匹配的会话</div>';
      return;
    }

    container.innerHTML = results
      .slice(0, 20)
      .map(
        (s) => `
      <div class="ai-session-search-result" data-url="${this._escape(s.url || '')}">
        <div style="font-weight:600;font-size:13px;color:#1a1a2e">${this._highlight(this._escape(s.title || 'Untitled'), query)}</div>
        <div style="font-size:11px;color:#666;margin-top:2px">${this._highlight(this._escape((s.summary || '').slice(0, 120)), query)}</div>
      </div>`
      )
      .join('');

    container.querySelectorAll('.ai-session-search-result').forEach((el) => {
      el.addEventListener('click', () => {
        const url = el.dataset.url;
        if (url) window.location.href = url;
      });
    });
  },

  destroy() {
    this.hide();
  },

  _escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  _highlight(text, query) {
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  },
};
