# 日语练习册（yueyue 和姐姐的 PK 练习网站）

网址：https://p54409872-commits.github.io/nihongo/

## 文件说明（index.html 里按这个顺序加载，顺序不能改）

### 基础

| 顺序 | 文件 | 作用 |
|---|---|---|
| 1 | index.html | 页面骨架、样式、Firebase 配置，按顺序加载下面所有脚本（另外从 jsDelivr 加载 d3、topojson、Firebase） |
| 2 | data.js | 动词、课程单元、易混淆题、填空题、变形规则、技巧手册 |
| 3 | words.js | 追加的延展动词（VERBS.push） |
| 4 | app.js | 核心：变形引擎、出题、判分、错题复习（1/3/7/10/21天）、登录、云同步、页面渲染 |
| 5 | pk.js | PK 和每日结果（judge：两人都做满 50 题再比正确率）、偷懒提醒 |
| 6 | travel.js | 旧的「环游世界」跑道和世界地图（d3 + topojson），默认隐藏 |
| 7 | ai.js | AI 聊天「さくら先生」（Gemini API），情景会话可自己设定情景、身份、关系 |
| 8 | pin.js | 每个人的 4 位密码 |
| 9 | cityinfo.js | 城市介绍、英文名、当地时间、季节、风土人情、美食、名人、发明 |
| 10 | shuffle.js | 题目洗牌、重刷单元 |
| 11 | more.js | 新题型（同词辨形、整句翻译、改错、反向辨认、JLPT仿真）和数据备份 |
| 12 | game.js | 游戏中心（60秒挑战、掉落分类、消消乐、句子拼图）和徽章 |
| 13 | near.js | 易错选项生成、答对后追加句子题 |
| 14 | explain.js | 答题后的规则讲解（具体错因、自他动词、易混点） |
| 15 | path.js | 学习模式（闯关／进阶）、按《大家的日语》顺序闯关、模拟测试、「下一题」按钮、PK 按各自目标判定 |
| 16 | why.js | ❌✅ 简明讲解、改错题讲解、「问さくら先生」按钮 |
| 17 | guide.js | 正确答案的形态说明（怎么变、什么时候用、情境、例句） |
| 18 | puzzle.js | 作用待确认 |
| 19 | travel2.js | 把旧「环游世界」卡片移到问候语下面，加折叠按钮 |
| 20 | write2.js | 作用待确认 |

### 小游戏、N5


| 顺序 | 文件 | 作用 |
|---|---|---|
| 21 | joshi.js | 🧩 助词练习（题库 JOSHIQ，记录在 S.joshi） |
| 22 | n5-grammar.js | 给助词练习追加 N5 语法题（JOSHIQ 和 JOSHI_L）。**必须紧跟在 joshi.js 后面** |
| 23 | aikeys.js | 作用待确认（AI 密钥相关界面；密钥本身不写在代码里） |
| 24 | joshi-entry.js | 闯关模式下显示「助词」大按钮 |
| 25 | listen.js | 🎧 听力和 📖 单词专项（题库 LISTENQ、WORDS2，记录在 S.wordgame） |
| 26 | n5-words.js | 给 WORDS2 追加 N5 单词。**必须在 listen.js 后面** |
| 27 | review.js | 🏁 综合测试（错题、单课复习、预习挑战），记录在 S.review |
| 28 | n5.js | 🔤 单词变形、🙇 单词敬体、💬 综合练习（情景对话），记录在 S.n5 |
| 29 | mixfix.js | 作用待确认 |

### 🎲 大富翁

| 顺序 | 文件 | 作用 |
|---|---|---|
| 30 | mono.js | 大富翁主体：33 个国家的棋盘、骰子、买地、过路费、收购、贷款、投资、机会和命运卡。做题拿骰子（连对 5 题、每天 50 题、复习、小游戏、PK 获胜） |
| 31 | mono-map.js | 大富翁世界地图（路线、首都、玩家位置、放大面板） |
| 32 | mono-en.js | 地名的英语和日语翻译、朗读 |
| 33 | mono-world.js | 世界数据 1：国家日语名、地区、地名日语、📸 旅游、🍜 美食 |
| 34 | mono-world2.js | 世界数据 2：🏪 打工（各国最低工资、工作、场景对话题）、🎓 留学、🎢 游乐场 |
| 35 | mono-world3.js | 世界数据 3：🎬 电影、🐼 动物、⭐ 追星 |
| 36 | mono-modes.js | 每圈换规则（11 个主题随机轮换）、套圈和经济危机、随机事件、合作圈、三语题目（日语优先，可翻译，可显示读音） |

### 📘 JLPT 练习

| 顺序 | 文件 | 作用 |
|---|---|---|
| 37 | n1-data.js | N1 题库：文字・语汇、文法（window.N1：TIPS、TRAPS、Q） |
| 38 | n1-b1.js | N1 补充题：文章的文法、读解、听力（25 题） |
| 39 | n1-notes.js | N1 题的句子意思、句型词典（N1NOTE、N1GRAM） |

| 40 | jlpt-b1.js | N5～N2 第 1 批 + 各级易错点（JLPT_TRAPS） |
| 41 | jlpt-b2.js | N5 第 2 批（全部 13 种题型） |
| 42 | jlpt-b3.js | N1 第 1 批 |
| 43 | jlpt-b4.js | N1 第 2 批 |
| 44 | jlpt-b5.js | N1 第 3 批 |
| 45 | jlpt-b6.js | N1 第 4 批 |
| 46 | n1.js | 「JLPT练习」页面：N5～N1 切换、按题型练习、错题本（连续 3 轮新题不复习，第 4 次强制做错题本）。**题库文件都要在它前面** |
| 47 | gram-lessons.js | 📚 技巧讲堂的课程：知识卡和题库（第 1 课 い→く，第 2 课 な→に） |
| 48 | gram.js | 📚 技巧讲堂：入口在「技巧手册」页面最上面，先学知识卡，再用 6 种题型练习，记录在 S.gram |

现在的题量：N5 100 题、N4 20 题、N3 21 题、N2 21 题、N1 438 题。

### 最后

| 顺序 | 文件 | 作用 |
|---|---|---|
| 47 | travel-toggle.js | 大富翁地图下面「显示／隐藏旧的环游世界」按钮 |
| 48 | explain2.js | 作用待确认 |

仓库里还有 season.js，但 index.html 没有加载它。

后面的文件通过 `window.函数名 = function(){...}` 覆盖前面文件的同名函数来增加功能。

## index.html 的加载规则

- **每个文件只能有一行**。同一个文件出现两次会出各种奇怪的问题（以前大富翁地图和旧跑道对不上，就是 mono.js 加载了两次）。
- **改了哪个文件，就只把那一行的版本号加 1**（比如 `mono.js?v=63` 改成 `?v=64`），不要再加新的一行。
- **新建了一个文件，才加新的一行**。比如 jlpt-b1.js 到 jlpt-b6.js 是 6 个不同的文件，要有 6 行。
- **index.html 里写了的文件，GitHub 里一定要有**，名字完全一样，和 index.html 放在同一层，否则会 404。

## 数据存在哪里（不在代码里）

- Firebase 项目：nihongo-37daf（Cloud Firestore，免费 Spark 方案）
- `rooms/{网站密码}`：两个人的名字 names、个人密码哈希 pins、AI 密钥 aiKey，以及大富翁进度 `mono_yueyue`、`mono_jiejie`

- `rooms/{网站密码}/players/{yueyue 或 jiejie}`：字段 json 里是这个人的全部进度（对象 S）
  - 小游戏：S.joshi、S.wordgame、S.review、S.n5
  - JLPT：S.n1（级别、做过的题、错题本、每日目标、强制复习计数）
- 浏览器 localStorage 里有本机缓存（以 jp- 开头）：
  - `jp-mono-{id}`：大富翁进度的本机副本
  - `jp-mono-zoom`：地图放大面板的设置
  - `jp-mono-kana-{id}`：大富翁题目要不要显示读音
  - `jp-show-old-travel`：要不要显示旧的环游世界
- 页面最下面的「数据备份」可以把两个人的进度下载成 json 文件

## Firestore 安全规则

    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /rooms/{room} {
          allow get, create, update: if room.size() >= 8;
          match /players/{player} {
            allow get, create, update: if room.size() >= 8 && player in ['yueyue', 'jiejie'];
          }
        }
      }
    }

## 修改代码时必须遵守（否则会弄坏旧数据）

1. VERBS、CONF、FILL、FIXQ、JLPTQ、WRITEQ 等题库数组：只能在最后追加，不能删除、不能调换顺序（错题复习是按位置记录的）。WORDS2、LISTENQ、JOSHIQ、JOSHI_L 也一样。
2. JLPT 题库（N1.Q、N1Q）按题目 id 记录错题：**id 不能改，也不能重复**。新题用新的 id。
3. 大富翁 mono.js 里的国家列表 C：只能在最后追加国家，前面的顺序不能改（买下的首都按位置记录）。
4. 新增的数据字段要在 app.js 的 normalize() 里补默认值，让旧数据也能用。大富翁的新字段在 mono.js 的 fresh() 里补。
5. 不要改选手的 id（yueyue、jiejie），名字可以改。
6. 不要换 Firebase 项目，不要删除 rooms 里的数据。

7. AI 密钥绝对不要写进代码（项目是公开的），它存在 Firestore 里。

## 出问题时怎么查

在网页上按 Cmd + Option + J（Mac 的 Chrome）打开控制台，看红色报错：

| 报错 | 意思 | 怎么办 |
|---|---|---|
| `status of 404` | 服务器上找不到这个文件 | 检查 GitHub 里文件名是否完全一样、是否放在和 index.html 同一层 |
| `xxx is not defined` | 某个函数不见了 | 通常是修改时把原来的一行替换掉了，而不是加在下面 |
| `Unexpected end of input` | 文件结尾被截断 | 重新完整粘贴一次，检查最后一行是 `})();` |
| `A listener indicated an asynchronous response…` | 浏览器插件产生的 | 不用管 |

## 内容里会过时的数据

这些数字写在代码里，过一段时间需要更新：

| 内容 | 文件 | 数据时间 |
|---|---|---|
| 国家 GDP 和排名 | mono.js | IMF 2026 年 10 月 |
| 各国最低工资 | mono-world2.js | 2026 年 |
| 人民币汇率 | mono-world2.js | 2026 年 11 月 19 日中间价 |
| 大学排名 | mono-world2.js | QS 世界大学排名 2027 |
| 动物保护等级 | mono-world3.js | IUCN 红色名录（各条写了年份） |

## 用到的外部服务

- GitHub Pages（网站托管）
- Firebase Cloud Firestore（数据同步）
- Google Gemini API 免费层（AI 聊天和整句批改，密钥在 Google AI Studio 申请）
- jsDelivr（d3、topojson、世界地图数据）
- 浏览器自带的朗读功能（听力、发音按钮）


注意：中国大陆通常无法访问 GitHub Pages、Firebase 和 Gemini。
