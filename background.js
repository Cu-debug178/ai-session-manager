// AI Session Manager - Background Service Worker
try { importScripts('background/storage.js'); } catch (e) { console.error('Failed to load storage module', e); }
console.log('AI Session Manager initialized');

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.storage.local.set({
      sessions: [],
      categories: [],
      tags: [],
      settings: {
        dotSize: 'small',
        navbarPosition: 'right'
      }
    });
    console.log('AI Session Manager: Default data initialized');
  }
});

// Message relay hub
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.type) {
    case 'GET_SESSIONS':
      Storage.getAllSessions().then((sessions) => {
        sendResponse({ sessions });
      });
      return true;

    case 'SAVE_SESSION':
      Storage.saveSession(message.session).then(() => {
        sendResponse({ success: true });
      }).catch((err) => {
        sendResponse({ success: false, error: err.message });
      });
      return true;

    case 'SAVE_SESSIONS_BATCH':
      Promise.all((message.sessions || []).map(s => Storage.saveSession(s))).then(() => {
        sendResponse({ success: true });
      }).catch((err) => {
        sendResponse({ success: false, error: err.message });
      });
      return true;

    case 'DELETE_SESSION':
      Storage.deleteSession(message.sessionId).then(() => {
        sendResponse({ success: true });
      });
      return true;

    case 'GET_CATEGORIES':
      Storage.getAllCategories().then((categories) => {
        sendResponse({ categories });
      });
      return true;

    case 'CREATE_CATEGORY':
      Storage.createCategory(message.name, message.color).then((category) => {
        sendResponse({ category });
      });
      return true;

    case 'SEARCH_SESSIONS':
      Storage.searchSessions(message.query).then((sessions) => {
        sendResponse({ sessions });
      });
      return true;

    case 'GET_STATS':
      Storage.getStats().then((stats) => {
        sendResponse({ stats });
      });
      return true;

    default:
      console.warn('AI Session Manager: Unknown message type', message.type);
      sendResponse({ error: 'Unknown message type' });
      return false;
  }
});
