// AI Session Manager - Storage Module
// Wraps chrome.storage.local for session, category, and tag management

const Storage = {
  // ─── Sessions ───────────────────────────────────────────

  getAllSessions() {
    return new Promise((resolve) => {
      chrome.storage.local.get('sessions', (data) => {
        if (chrome.runtime.lastError) {
          console.error('Storage error (getAllSessions):', chrome.runtime.lastError);
          resolve([]);
          return;
        }
        resolve(data.sessions || []);
      });
    });
  },

  getSession(id) {
    return this.getAllSessions().then((sessions) => {
      return sessions.find((s) => s.id === id) || null;
    });
  },

  saveSession(session) {
    return this.getAllSessions().then((sessions) => {
      const idx = sessions.findIndex((s) => s.id === session.id);
      if (idx >= 0) {
        sessions[idx] = { ...sessions[idx], ...session, timestamp: Date.now() };
      } else {
        sessions.push({ ...session, timestamp: Date.now() });
      }
      return this._set('sessions', sessions);
    });
  },

  deleteSession(id) {
    return this.getAllSessions().then((sessions) => {
      const filtered = sessions.filter((s) => s.id !== id);
      return this._set('sessions', filtered);
    });
  },

  searchSessions(query) {
    const q = query.toLowerCase();
    return this.getAllSessions().then((sessions) => {
      return sessions.filter(
        (s) =>
          (s.title && s.title.toLowerCase().includes(q)) ||
          (s.summary && s.summary.toLowerCase().includes(q)) ||
          (s.content && s.content.toLowerCase().includes(q))
      );
    });
  },

  getSessionsByCategory(categoryId) {
    return this.getAllSessions().then((sessions) => {
      return sessions.filter((s) => s.categoryId === categoryId);
    });
  },

  // ─── Categories ─────────────────────────────────────────

  getAllCategories() {
    return new Promise((resolve) => {
      chrome.storage.local.get('categories', (data) => {
        if (chrome.runtime.lastError) {
          console.error('Storage error (getAllCategories):', chrome.runtime.lastError);
          resolve([]);
          return;
        }
        resolve(data.categories || []);
      });
    });
  },

  createCategory(name, color) {
    const category = {
      id: 'cat_' + Date.now(),
      name,
      color: color || '#4361ee',
      sortOrder: 0,
    };
    return this.getAllCategories().then((categories) => {
      categories.push(category);
      return this._set('categories', categories).then(() => category);
    });
  },

  updateCategory(id, data) {
    return this.getAllCategories().then((categories) => {
      const idx = categories.findIndex((c) => c.id === id);
      if (idx >= 0) {
        categories[idx] = { ...categories[idx], ...data };
      }
      return this._set('categories', categories);
    });
  },

  deleteCategory(id) {
    return this.getAllCategories().then((categories) => {
      const filtered = categories.filter((c) => c.id !== id);
      return this._set('categories', filtered);
    });
  },

  // ─── Tags ────────────────────────────────────────────────

  getAllTags() {
    return new Promise((resolve) => {
      chrome.storage.local.get('tags', (data) => {
        if (chrome.runtime.lastError) {
          console.error('Storage error (getAllTags):', chrome.runtime.lastError);
          resolve([]);
          return;
        }
        resolve(data.tags || []);
      });
    });
  },

  createTag(name) {
    const tag = { id: 'tag_' + Date.now(), name };
    return this.getAllTags().then((tags) => {
      tags.push(tag);
      return this._set('tags', tags).then(() => tag);
    });
  },

  deleteTag(id) {
    return this.getAllTags().then((tags) => {
      const filtered = tags.filter((t) => t.id !== id);
      return this._set('tags', filtered);
    });
  },

  // ─── Stats ────────────────────────────────────────────────

  async getStats() {
    const [sessions, categories, tags] = await Promise.all([
      this.getAllSessions(),
      this.getAllCategories(),
      this.getAllTags(),
    ]);
    return {
      totalSessions: sessions.length,
      totalCategories: categories.length,
      totalTags: tags.length,
    };
  },

  // ─── Internal ────────────────────────────────────────────

  _set(key, value) {
    return new Promise((resolve, reject) => {
      chrome.storage.local.set({ [key]: value }, () => {
        if (chrome.runtime.lastError) {
          console.error(`Storage error (_set ${key}):`, chrome.runtime.lastError);
          reject(chrome.runtime.lastError);
          return;
        }
        resolve();
      });
    });
  },
};
