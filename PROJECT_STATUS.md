# Sayfolio 项目状态

更新于 2026-12-31 · GitHub 默认分支及本次记录分支为 `main`。最近核对的功能基线为 [v0.4.0 · PR #1](https://github.com/TracyZZZmm/Sayfolio/pull/1)，已合并至 `ae3f7f4`。本次仅添加交接文档。

## 产品目标

帮助在英语环境工作的非母语者，用自己的项目经历练习会议沟通、项目汇报和面试。让同一套有效表达能跨场景复用，减少每次换岗重新准备的时间。

## 已确定的设计

- 保留中英文切换、提示、语音和打字。鼓励先自己回答，再对照示例、标记复习、脱稿重讲。
- 将语言准确性与职场决策分开反馈。语法工具只做有限规则纠错。游戏由自评和规则决定后果，不声称使用 AI 评分。
- 公开版从空白项目档案开始。私人版单独维护。仓库只保留脱敏内容和虚构示例。Corporate Chaos 是应用内模块。
- 练习进度保存在当前浏览器。扩充题库时保留已有题目 ID 和顺序，避免旧记录错配。

## 已完成功能及代码入口

| 模块 | main 中已实现 | 主要文件（位于 dist/） |
| --- | --- | --- |
| 首页与 My Learning Progress | 推荐练习、分项进度、待复习、用时估算、历史记录 | app.js、dashboard.js、dashboard.css |
| 内容与训练 | v0.4.0 合并说明记录 336 道练习。支持语法、介词、词汇、职场表达及 Content Coverage | curriculum.js、more.js、drills.js、lab.js |
| 档案与面试 | 手动添加项目、导入 LinkedIn 职位 CSV、粘贴岗位描述、面试题和故事卡复用 | onboard.js、studio.js、bank.js |
| 表达工具 | 只改语法、笔记、收藏、双语界面 | grammar.js、app.js、lang.js |
| Corporate Chaos | 五个快速挑战、七项职业指标、参考表达、回放、共享笔记与练习记录 | chaos.js |

## 未解决的问题

- **发布差异**。GitHub 已合并 v0.4.0，尚未验证线上两个版本均包含这些改动。不要直接用公开版覆盖私人版。
- **资料深度**。八份资料按索引、主题或章节关联统计。一题关联即可计入，不能据此推断原资料已逐题转化。部分题量标签仍写死在 dashboard.js。
- **进度口径**。当前百分比计入已通过和待复习题，代表练过的比例。估算用时来自固定单题时长。两者都不能直接代表掌握程度。
- **设备与导入**。尚未验证手机端完整语音流程。LinkedIn 当前采用文件导入，未实现账户直连。浏览器记录不跨设备同步。

## 下一步（建议顺序）

1. 比对线上版本与 main，分别核验首页、进度详情、题库和档案隔离，记录实际发布版本。
2. 按八份资料列出已关联主题、实际题数和缺口。将固定题量改成动态统计，分开显示练过、掌握和待复习。
3. 增加仪表板与旧进度兼容测试，覆盖切换语言保留输入、重复作答去重、刷新恢复和手机语音降级。

## 验证与交接

本次核对了 GitHub 合并记录、脚本入口、训练和进度逻辑。未修改运行代码，未执行浏览器回归。根目录运行 `node validate.cjs` 可检查游戏模拟流程，不能替代整个应用的测试。用 `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` 本地预览。

每次新会话先读本文件和相关源码。开发任务完成或提交代码时同步更新本文件，具体规则见 [AGENTS.md](AGENTS.md)。

## 2027-01-02 release sync handoff

- Working branch: `feature/public-release-sync-20270102`; verified main baseline `576159ca9e3723ec01f347256fdd290da41c454c`.
- Reconstructed import replacement/failure cleanup in `dist/onboard.js`; stale async failure callbacks are ignored. Commit `c212047365a9747e9a6a84946ec8ed1dabd369b1`.
- Prior session reported syntax checks, game validation and four import tests passing on its local patch. That exact patch and test file are unavailable in this session; the reconstructed patch has not been executed or browser-tested. Do not treat earlier results as verification of this commit.
- Next: restore regression tests, verify modal close/reopen and overlapping file reads, run syntax and browser checks, confirm content redistribution rights and mobile voice behavior before merging. Public deployment asset parity is not byte-verified. No private profile data added. Main and deployment unchanged by this branch.
