# AI Session Manager 浏览器插件

## TL;DR
> **Summary**: 开发一个浏览器插件，用于管理ChatGPT、Claude、Gemini等主流AI网站的会话，支持用户手动分类、导航、搜索功能
> **Deliverables**: Chrome/Edge浏览器插件，包含会话管理、分类、导航、搜索功能
> **Effort**: Medium
> **Parallel**: YES - 3 waves
> **Critical Path**: 项目初始化 → 核心功能开发 → UI交互实现 → 测试验证

## Context
### Original Request
用户希望制作一个浏览器插件，用于管理AI网站的会话。主要功能包括：
1. 相同类别的会话合并在一起
2. 当前会话中有导航栏，鼠标悬停可以查看历史对话
3. 点击历史对话可以跳转
4. 不使用时历史对话显示为小圆点
5. 鼠标浮动到点上才会显示内容
6. 点击点可以跳转
7. 支持搜索功能

### Interview Summary
**已确认的需求**：
- 目标网站：ChatGPT、Claude、Gemini等主流AI网站
- 浏览器支持：Chrome + Edge（共享Chromium内核，Manifest V3）
- 会话分类：用户手动分类，支持标签+分类组合
- 数据存储：仅本地存储（Chrome Storage API）
- 导航栏位置：页面右侧固定
- 点显示样式：小圆点
- API交互：不需要，仅通过DOM操作获取会话信息
- 额外功能：搜索功能
- UI风格：简洁现代
- 离线支持：不需要
- 功能优先级：核心功能优先

### Metis Review
Metis咨询超时，已跳过。根据需求分析，主要风险包括：
1. 不同AI网站的DOM结构差异较大，需要适配
2. 会话数据提取的准确性需要验证
3. 用户手动分类的易用性需要优化

## Work Objectives
### Core Objective
开发一个功能完整的浏览器插件，能够管理多个AI网站的会话，提供分类、导航、搜索功能，提升用户的多会话管理效率。

### Deliverables
1. Chrome/Edge浏览器插件（Manifest V3）
2. 会话管理核心功能（提取、存储、分类）
3. 导航栏UI组件（右侧固定、小圆点显示、悬停预览、点击跳转）
4. 搜索功能
5. 用户手册和安装说明

### Definition of Done (verifiable conditions with commands)
- [ ] 插件可以在Chrome和Edge中正常安装和运行
- [ ] 能够正确提取ChatGPT、Claude、Gemini的会话信息
- [ ] 用户可以创建分类和标签，并将会话分配到不同分类
- [ ] 导航栏在页面右侧正确显示，小圆点代表不同会话
- [ ] 鼠标悬停在小圆点上显示会话预览
- [ ] 点击小圆点可以跳转到对应会话
- [ ] 搜索功能可以按标题和内容搜索会话
- [ ] 数据持久化到本地存储，重启浏览器后数据不丢失

### Must Have
- 核心会话管理功能（提取、存储、分类）
- 导航栏UI（右侧固定、小圆点、悬停预览、点击跳转）
- 搜索功能
- 本地数据持久化
- Chrome和Edge兼容性

### Must NOT Have (guardrails, AI slop patterns, scope boundaries)
- 不支持云同步或多设备同步
- 不支持离线访问或会话内容缓存
- 不与AI网站API交互，仅通过DOM操作
- 不支持移动端或桌面应用
- 不添加不必要的动画效果或复杂UI

## Verification Strategy
> ZERO HUMAN INTERVENTION - all verification is agent-executed.
- Test decision: 测试后置 + 功能测试
- QA policy: 每个任务都有agent执行的场景验证
- Evidence: .sisyphus/evidence/task-{N}-{slug}.{ext}

## Execution Strategy
### Parallel Execution Waves
> Target: 5-8 tasks per wave. <3 per wave (except final) = under-splitting.
> Extract shared dependencies as Wave-1 tasks for max parallelism.

**Wave 1 (Foundation — 3 tasks):** 项目基础 + 数据层
| Task | Category | Can Parallel | Blocked By |
|------|----------|-------------|------------|
| 1. 项目初始化与Manifest V3配置 | `quick` | NO | — |
| 2. 会话数据提取模块开发 | `unspecified-high` | NO (after 1) | [1] |
| 3. 本地数据存储模块开发 | `unspecified-high` | YES (with 2) | [1] |

Execution: Task 1 first (serial). After Task 1 completes → Tasks 2 + 3 in parallel.

**Wave 2 (UI — 2 tasks):** 界面功能
| Task | Category | Can Parallel | Blocked By |
|------|----------|-------------|------------|
| 4. 导航栏UI组件开发 | `visual-engineering` | YES (with 5) | [1, 2, 3] |
| 5. 搜索功能开发 | `unspecified-high` | YES (with 4) | [1, 2, 3] |

Execution: Tasks 4 + 5 in parallel after Wave 1 all complete.

**Wave 3 (Integration — 1 task):** 集成与交付
| Task | Category | Can Parallel | Blocked By |
|------|----------|-------------|------------|
| 6. 集成测试与优化 | `unspecified-high` | NO | [1, 2, 3, 4, 5] |

### Dependency Matrix (full, all tasks)
```
         │ 1 │ 2 │ 3 │ 4 │ 5 │ 6
─────────┼───┼───┼───┼───┼───┼───
Dep on 1 │ · │ ✓ │ ✓ │ ✓ │ ✓ │ ✓
Dep on 2 │ · │ · │ · │ ✓ │ ✓ │ ✓
Dep on 3 │ · │ · │ · │ ✓ │ ✓ │ ✓
Dep on 4 │ · │ · │ · │ · │ · │ ✓
Dep on 5 │ · │ · │ · │ · │ · │ ✓
Dep on 6 │ · │ · │ · │ · │ · │ ·
```

### Agent Dispatch Summary (wave → task count → categories)
| Wave | Tasks | Categories |
|------|-------|------------|
| Wave 1 | 3 (1 serial → 2 parallel) | `quick`, `unspecified-high` |
| Wave 2 | 2 (parallel) | `visual-engineering`, `unspecified-high` |
| Wave 3 | 1 (serial) | `unspecified-high` |

## TODOs
> Implementation + Test = ONE task. Never separate.
> EVERY task MUST have: Agent Profile + Parallelization + QA Scenarios.

- [ ] 1. 项目初始化与Manifest V3配置

  **What to do**: 
  1. 创建Chrome扩展项目结构
  2. 配置Manifest V3文件（manifest.json）
  3. 设置必要的权限（activeTab, storage, scripting）
  4. 创建基础的Background Service Worker
  5. 创建基础的Content Script结构
  6. 设置开发环境和构建工具

  **Must NOT do**: 
  - 不要添加不必要的权限
  - 不要使用已弃用的API

  **Recommended Agent Profile**:
  - Category: `quick` - Reason: 项目初始化是基础任务，复杂度低
  - Skills: [] - 无特殊技能需求
  - Omitted: [] - 无

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: [2, 3, 4, 5, 6] | Blocked By: []

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: Chrome Extension Manifest V3官方文档
  - API/Type: Chrome Storage API, Content Scripts API
  - Test: 无
  - External: https://developer.chrome.com/docs/extensions/mv3/

  **Acceptance Criteria** (agent-executable only):
  - [ ] 项目结构正确创建
  - [ ] manifest.json配置正确，包含所有必要权限
  - [ ] Background Service Worker可以正常启动
  - [ ] Content Script可以正常注入页面

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: 插件加载验证
    Tool: Bash
    Steps: 使用Chrome加载未打包的扩展，检查扩展管理页面
    Expected: 扩展显示为"已启用"状态，无错误信息
    Evidence: .sisyphus/evidence/task-1-extension-load.txt

  Scenario: 权限验证
    Tool: Bash
    Steps: 检查manifest.json中的权限配置
    Expected: 包含activeTab、storage、scripting权限
    Evidence: .sisyphus/evidence/task-1-permissions.txt
  ```

  **Commit**: YES | Message: `feat(init): 初始化AI Session Manager项目结构` | Files: [manifest.json, background.js, content-scripts/, package.json]

- [ ] 2. 会话数据提取模块开发

  **What to do**: 
  1. 分析ChatGPT、Claude、Gemini的DOM结构
  2. 开发通用的会话数据提取接口
  3. 为每个AI网站实现特定的提取器
  4. 提取会话ID、标题、时间戳、内容摘要
  5. 处理动态加载和懒加载内容
  6. 实现数据验证和错误处理

  **Must NOT do**: 
  - 不要使用AI网站API，仅DOM操作
  - 不要修改AI网站的原始DOM结构
  - 不要添加过多的DOM查询影响性能

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: 需要深入分析多个网站的DOM结构，复杂度较高
  - Skills: [] - 无特殊技能需求
  - Omitted: [] - 无

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: [3, 4, 5, 6] | Blocked By: [1]

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: Content Scripts注入和DOM操作模式
  - API/Type: Chrome Content Scripts API, DOM API
  - Test: 无
  - External: ChatGPT、Claude、Gemini网站结构

  **Acceptance Criteria** (agent-executable only):
  - [ ] 能够正确提取ChatGPT的会话信息
  - [ ] 能够正确提取Claude的会话信息
  - [ ] 能够正确提取Gemini的会话信息
  - [ ] 提取的数据包含ID、标题、时间戳、内容摘要
  - [ ] 处理动态加载内容，不遗漏会话

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: ChatGPT会话提取验证
    Tool: Playwright
    Steps: 打开ChatGPT网站，创建新会话，运行提取脚本
    Expected: 成功提取会话ID、标题、时间戳
    Evidence: .sisyphus/evidence/task-2-chatgpt-extract.txt

  Scenario: Claude会话提取验证
    Tool: Playwright
    Steps: 打开Claude网站，创建新会话，运行提取脚本
    Expected: 成功提取会话ID、标题、时间戳
    Evidence: .sisyphus/evidence/task-2-claude-extract.txt

  Scenario: Gemini会话提取验证
    Tool: Playwright
    Steps: 打开Gemini网站，创建新会话，运行提取脚本
    Expected: 成功提取会话ID、标题、时间戳
    Evidence: .sisyphus/evidence/task-2-gemini-extract.txt
  ```

  **Commit**: YES | Message: `feat(core): 实现会话数据提取模块` | Files: [content-scripts/extractors/, content-scripts/utils/]

- [ ] 3. 本地数据存储模块开发

  **What to do**: 
  1. 设计数据存储结构（会话、分类、标签）
  2. 实现Chrome Storage API封装
  3. 实现会话数据的CRUD操作
  4. 实现分类和标签的CRUD操作
  5. 实现数据查询和过滤功能
  6. 实现数据备份和恢复机制
  7. 处理存储限制和错误处理

  **Must NOT do**: 
  - 不要使用云存储或外部数据库
  - 不要存储敏感信息（如API密钥）
  - 不要超过Chrome Storage API的存储限制

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: 需要设计数据结构和存储逻辑，复杂度较高
  - Skills: [] - 无特殊技能需求
  - Omitted: [] - 无

  **Parallelization**: Can Parallel: YES | Wave 1 | Blocks: [4, 5, 6] | Blocked By: [1]

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: Chrome Storage API使用模式
  - API/Type: chrome.storage.local API
  - Test: 无
  - External: https://developer.chrome.com/docs/extensions/reference/storage/

  **Acceptance Criteria** (agent-executable only):
  - [ ] 数据结构设计合理，支持会话、分类、标签
  - [ ] CRUD操作功能完整，无数据丢失
  - [ ] 查询和过滤功能正常工作
  - [ ] 数据备份和恢复机制有效
  - [ ] 处理存储限制，不超出配额

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: 数据存储验证
    Tool: Bash
    Steps: 创建测试会话数据，保存到存储，然后读取验证
    Expected: 数据完整保存和读取，无丢失
    Evidence: .sisyphus/evidence/task-3-storage-verify.txt

  Scenario: 分类和标签操作验证
    Tool: Bash
    Steps: 创建分类和标签，将会话分配到分类，添加标签
    Expected: 分类和标签正确关联，查询返回正确结果
    Evidence: .sisyphus/evidence/task-3-category-tag.txt

  Scenario: 数据备份恢复验证
    Tool: Bash
    Steps: 备份数据，删除部分数据，恢复备份
    Expected: 数据完全恢复，无丢失
    Evidence: .sisyphus/evidence/task-3-backup-restore.txt
  ```

  **Commit**: YES | Message: `feat(storage): 实现本地数据存储模块` | Files: [background/storage/, background/models/]

- [ ] 4. 导航栏UI组件开发

  **What to do**: 
  1. 设计右侧固定导航栏布局
  2. 实现小圆点显示组件
  3. 实现悬停预览功能
  4. 实现点击跳转功能
  5. 实现分类和标签筛选
  6. 实现响应式设计，适应不同屏幕尺寸
  7. 实现简洁现代的UI风格

  **Must NOT do**: 
  - 不要使用复杂的动画效果
  - 不要遮挡AI网站的主要内容
  - 不要影响页面性能

  **Recommended Agent Profile**:
  - Category: `visual-engineering` - Reason: 需要实现UI组件和交互效果
  - Skills: [] - 无特殊技能需求
  - Omitted: [] - 无

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: [6] | Blocked By: [1, 2, 3]

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: Content Scripts注入UI组件模式
  - API/Type: CSS, JavaScript DOM操作
  - Test: 无
  - External: 无

  **Acceptance Criteria** (agent-executable only):
  - [ ] 导航栏在页面右侧正确显示
  - [ ] 小圆点正确显示会话状态
  - [ ] 悬停预览功能正常工作
  - [ ] 点击跳转功能正常工作
  - [ ] 分类和标签筛选功能正常
  - [ ] 响应式设计适应不同屏幕

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: 导航栏显示验证
    Tool: Playwright
    Steps: 打开AI网站，检查导航栏是否显示在右侧
    Expected: 导航栏固定在右侧，不遮挡主要内容
    Evidence: .sisyphus/evidence/task-4-navbar-display.txt

  Scenario: 小圆点交互验证
    Tool: Playwright
    Steps: 鼠标悬停在小圆点上，检查预览显示
    Expected: 显示会话预览，包含标题和摘要
    Evidence: .sisyphus/evidence/task-4-dot-hover.txt

  Scenario: 点击跳转验证
    Tool: Playwright
    Steps: 点击小圆点，检查页面跳转
    Expected: 跳转到对应会话页面
    Evidence: .sisyphus/evidence/task-4-click-jump.txt
  ```

  **Commit**: YES | Message: `feat(ui): 实现导航栏UI组件` | Files: [content-scripts/ui/, content-scripts/styles/]

- [ ] 5. 搜索功能开发

  **What to do**: 
  1. 设计搜索界面和交互
  2. 实现按标题搜索功能
  3. 实现按内容搜索功能
  4. 实现实时搜索和过滤
  5. 实现搜索结果高亮显示
  6. 实现搜索历史记录
  7. 优化搜索性能

  **Must NOT do**: 
  - 不要使用外部搜索服务
  - 不要存储敏感搜索内容
  - 不要影响页面性能

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: 需要实现复杂的搜索逻辑和UI
  - Skills: [] - 无特殊技能需求
  - Omitted: [] - 无

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: [6] | Blocked By: [1, 2, 3]

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: Content Scripts注入搜索组件模式
  - API/Type: JavaScript搜索算法, CSS样式
  - Test: 无
  - External: 无

  **Acceptance Criteria** (agent-executable only):
  - [ ] 搜索界面正确显示
  - [ ] 按标题搜索功能正常工作
  - [ ] 按内容搜索功能正常工作
  - [ ] 实时搜索和过滤响应及时
  - [ ] 搜索结果高亮显示正确
  - [ ] 搜索历史记录功能正常

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: 标题搜索验证
    Tool: Playwright
    Steps: 输入搜索关键词，检查搜索结果
    Expected: 显示匹配的会话，标题高亮显示
    Evidence: .sisyphus/evidence/task-5-title-search.txt

  Scenario: 内容搜索验证
    Tool: Playwright
    Steps: 输入内容关键词，检查搜索结果
    Expected: 显示包含关键词的会话，内容高亮显示
    Evidence: .sisyphus/evidence/task-5-content-search.txt

  Scenario: 实时搜索验证
    Tool: Playwright
    Steps: 逐步输入关键词，检查实时过滤效果
    Expected: 搜索结果实时更新，无延迟
    Evidence: .sisyphus/evidence/task-5-realtime-search.txt
  ```

  **Commit**: YES | Message: `feat(search): 实现搜索功能` | Files: [content-scripts/search/, content-scripts/ui/search/]

- [ ] 6. 集成测试与优化

  **What to do**: 
  1. 集成所有模块，确保功能完整
  2. 进行端到端测试
  3. 性能优化和内存管理
  4. 错误处理和边界情况处理
  5. 用户体验优化
  6. 文档和用户手册编写
  7. 打包和发布准备

  **Must NOT do**: 
  - 不要添加新功能
  - 不要修改核心架构
  - 不要跳过测试环节

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: 需要综合测试和优化，复杂度较高
  - Skills: [] - 无特殊技能需求
  - Omitted: [] - 无

  **Parallelization**: Can Parallel: NO | Wave 3 | Blocks: [] | Blocked By: [1, 2, 3, 4, 5]

  **References** (executor has NO interview context - be exhaustive):
  - Pattern: 测试和优化模式
  - API/Type: Chrome Extension测试工具
  - Test: 无
  - External: 无

  **Acceptance Criteria** (agent-executable only):
  - [ ] 所有模块集成正常，无冲突
  - [ ] 端到端测试通过
  - [ ] 性能指标达标（加载时间<2秒，内存<50MB）
  - [ ] 错误处理完善，无崩溃
  - [ ] 用户体验流畅，无卡顿
  - [ ] 文档完整，用户可独立使用

  **QA Scenarios** (MANDATORY - task incomplete without these):
  ```
  Scenario: 端到端功能验证
    Tool: Playwright
    Steps: 完整测试所有功能流程
    Expected: 所有功能正常工作，无错误
    Evidence: .sisyphus/evidence/task-6-e2e-test.txt

  Scenario: 性能测试
    Tool: Bash
    Steps: 测试插件加载时间和内存使用
    Expected: 加载时间<2秒，内存<50MB
    Evidence: .sisyphus/evidence/task-6-performance.txt

  Scenario: 错误处理测试
    Tool: Playwright
    Steps: 模拟各种错误情况（网络错误、存储满等）
    Expected: 优雅处理错误，不崩溃
    Evidence: .sisyphus/evidence/task-6-error-handling.txt
  ```

  **Commit**: YES | Message: `feat(test): 完成集成测试和优化` | Files: [tests/, docs/, package.json]

## Final Verification Wave (MANDATORY — after ALL implementation tasks)
> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**
> **Never mark F1-F4 as checked before getting user's okay.** Rejection or user feedback -> fix -> re-run -> present again -> wait for okay.
- [ ] F1. Plan Compliance Audit — oracle
- [ ] F2. Code Quality Review — unspecified-high
- [ ] F3. Real Manual QA — unspecified-high (+ playwright if UI)
- [ ] F4. Scope Fidelity Check — deep

## Commit Strategy
- 每个任务完成后提交一次
- 提交信息格式: `type(scope): description`
- 主要类型: feat, fix, test, docs, refactor
- 每个提交包含相关的测试和文档更新

## Success Criteria
1. 插件可以在Chrome和Edge中正常安装和运行
2. 能够正确提取ChatGPT、Claude、Gemini的会话信息
3. 用户可以创建分类和标签，并将会话分配到不同分类
4. 导航栏在页面右侧正确显示，小圆点代表不同会话
5. 鼠标悬停在小圆点上显示会话预览
6. 点击小圆点可以跳转到对应会话
7. 搜索功能可以按标题和内容搜索会话
8. 数据持久化到本地存储，重启浏览器后数据不丢失
9. 所有测试通过，性能指标达标
10. 用户文档完整，可独立使用