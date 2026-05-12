// AI Session Manager - Popup Script

document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  loadCategories();
  loadRecentSessions();

  // Search input handler
  document.getElementById('searchInput').addEventListener('input', (e) => {
    const query = e.target.value.trim();
    if (query) {
      searchSessions(query);
    } else {
      loadRecentSessions();
    }
  });

  // Add category button
  document.getElementById('addCategoryBtn').addEventListener('click', () => {
    const name = prompt('请输入分类名称：');
    if (name && name.trim()) {
      addCategory(name.trim());
    }
  });

  // Settings button
  document.getElementById('openSettingsBtn').addEventListener('click', () => {
    // TODO: Open settings page
    console.log('Settings clicked');
  });
});

function loadStats() {
  chrome.storage.local.get('sessions', (data) => {
    const count = (data.sessions || []).length;
    document.getElementById('sessionCount').textContent = count;
  });
}

function loadCategories() {
  chrome.storage.local.get('categories', (data) => {
    const categories = data.categories || [];
    const container = document.getElementById('categoryList');
    if (categories.length === 0) {
      container.innerHTML = '<p class="empty-hint">暂无分类，点击"新建分类"创建</p>';
      return;
    }
    container.innerHTML = categories.map(cat =>
      `<span class="category-tag">${cat.name}</span>`
    ).join('');
  });
}

function loadRecentSessions() {
  chrome.storage.local.get('sessions', (data) => {
    const sessions = data.sessions || [];
    const container = document.getElementById('recentSessions');
    if (sessions.length === 0) {
      container.innerHTML = '<p class="empty-hint">暂无会话数据</p>';
      return;
    }
    const recent = sessions.slice(-5).reverse();
    container.innerHTML = recent.map(session =>
      `<div class="session-item">
        <div class="session-title">${escapeHtml(session.title || '未命名会话')}</div>
        <div class="session-site">${escapeHtml(session.site || '')}</div>
      </div>`
    ).join('');
  });
}

function searchSessions(query) {
  chrome.storage.local.get('sessions', (data) => {
    const sessions = data.sessions || [];
    const q = query.toLowerCase();
    const results = sessions.filter(s =>
      (s.title && s.title.toLowerCase().includes(q)) ||
      (s.summary && s.summary.toLowerCase().includes(q))
    );
    const container = document.getElementById('recentSessions');
    if (results.length === 0) {
      container.innerHTML = '<p class="empty-hint">未找到匹配的会话</p>';
      return;
    }
    container.innerHTML = results.slice(0, 10).map(session =>
      `<div class="session-item">
        <div class="session-title">${highlightText(escapeHtml(session.title || '未命名会话'), query)}</div>
        <div class="session-site">${escapeHtml(session.site || '')}</div>
      </div>`
    ).join('');
  });
}

function addCategory(name) {
  chrome.storage.local.get('categories', (data) => {
    const categories = data.categories || [];
    categories.push({ id: Date.now().toString(), name });
    chrome.storage.local.set({ categories }, () => {
      loadCategories();
      loadStats();
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function highlightText(text, query) {
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}
