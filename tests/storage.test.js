// AI Session Manager - Storage Module Tests
// Run with: node tests/storage.test.js (requires mocked chrome API)

// Mock chrome.storage.local
global.chrome = {
  runtime: { lastError: null },
  storage: {
    local: {
      data: {},
      get(keys, callback) {
        if (typeof keys === 'string') keys = [keys];
        const result = {};
        if (Array.isArray(keys)) {
          keys.forEach((k) => { result[k] = this.data[k] || []; });
        } else {
          Object.assign(result, this.data);
        }
        setTimeout(() => callback(result), 0);
      },
      set(items, callback) {
        Object.assign(this.data, items);
        setTimeout(() => callback(), 0);
      },
    },
  },
};

const fs = require('fs');
const path = require('path');
const storageCode = fs.readFileSync(path.join(__dirname, '../background/storage.js'), 'utf8');
eval(storageCode.replace('const Storage', 'var Storage'));

// Tests
async function runTests() {
  let passed = 0;
  let failed = 0;

  function assert(condition, name) {
    if (condition) {
      console.log(`  PASS: ${name}`);
      passed++;
    } else {
      console.error(`  FAIL: ${name}`);
      failed++;
    }
  }

  // Reset
  chrome.storage.local.data = {};

  // Test 1: getAllSessions returns empty array initially
  console.log('\nTest 1: Initial state');
  const sessions1 = await Storage.getAllSessions();
  assert(Array.isArray(sessions1) && sessions1.length === 0, 'getAllSessions returns empty array');

  // Test 2: saveSession adds a session
  console.log('\nTest 2: Save session');
  const session1 = { id: 's1', title: 'Test Session', site: 'chatgpt', timestamp: Date.now() };
  await Storage.saveSession(session1);
  const sessions2 = await Storage.getAllSessions();
  assert(sessions2.length === 1, 'getAllSessions returns 1 session');
  assert(sessions2[0].id === 's1', 'Session ID matches');

  // Test 3: getSession returns correct session
  console.log('\nTest 3: Get session by ID');
  const found = await Storage.getSession('s1');
  assert(found !== null && found.title === 'Test Session', 'getSession returns correct session');
  const notFound = await Storage.getSession('nonexistent');
  assert(notFound === null, 'getSession returns null for nonexistent');

  // Test 4: saveSession updates existing
  console.log('\nTest 4: Update session');
  await Storage.saveSession({ id: 's1', title: 'Updated Title' });
  const updated = await Storage.getSession('s1');
  assert(updated.title === 'Updated Title', 'Session title updated');
  assert(typeof updated.timestamp === 'number', 'Timestamp updated');

  // Test 5: deleteSession
  console.log('\nTest 5: Delete session');
  await Storage.saveSession({ id: 's2', title: 'To Delete' });
  let sessions3 = await Storage.getAllSessions();
  assert(sessions3.length === 2, '2 sessions before delete');
  await Storage.deleteSession('s2');
  sessions3 = await Storage.getAllSessions();
  assert(sessions3.length === 1 && sessions3[0].id === 's1', '1 session after delete');

  // Test 6: searchSessions
  console.log('\nTest 6: Search sessions');
  await Storage.saveSession({ id: 's3', title: 'React Tutorial', summary: 'Learning React hooks' });
  await Storage.saveSession({ id: 's4', title: 'Vue Guide', summary: 'Vue 3 composition API' });
  const reactResults = await Storage.searchSessions('react');
  assert(reactResults.length === 1, 'Search finds React session');
  assert(reactResults[0].id === 's3', 'Correct session found');
  const allResults = await Storage.searchSessions('');
  assert(allResults.length === 3, 'Empty query returns all');

  // Test 7: Categories
  console.log('\nTest 7: Categories');
  const cat = await Storage.createCategory('Work', '#ff0000');
  assert(cat.name === 'Work', 'Category created');
  const categories = await Storage.getAllCategories();
  assert(categories.length === 1, '1 category');
  await Storage.updateCategory(cat.id, { name: 'Work Updated' });
  const updatedCat = await Storage.getAllCategories();
  assert(updatedCat[0].name === 'Work Updated', 'Category updated');
  await Storage.deleteCategory(cat.id);
  const emptyCats = await Storage.getAllCategories();
  assert(emptyCats.length === 0, 'Category deleted');

  // Test 8: Tags
  console.log('\nTest 8: Tags');
  const tag = await Storage.createTag('important');
  assert(tag.name === 'important', 'Tag created');
  const tags = await Storage.getAllTags();
  assert(tags.length === 1, '1 tag');
  await Storage.deleteTag(tag.id);
  const emptyTags = await Storage.getAllTags();
  assert(emptyTags.length === 0, 'Tag deleted');

  // Test 9: getStats
  console.log('\nTest 9: Stats');
  const stats = await Storage.getStats();
  assert(stats.totalSessions === 3, `Stats sessions: ${stats.totalSessions}`);

  // Summary
  console.log(`\n${'='.repeat(40)}`);
  console.log(`Results: ${passed} passed, ${failed} failed, ${passed + failed} total`);
  console.log(`${'='.repeat(40)}`);
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(console.error);
