// n1.js — JLPT 考试练习（N5～N1）：学习模式里的「JLPT练习」，不混进智能练习
// 题库：n1-data.js、n1-b1.js（N1）＋ jlpt-b*.js（N5～N2，每题带 lv）
// 错题：按级别汇总进错题本；连续练 3 轮新题没做错题回顾，第 4 次会先强制做一次错题本
// 答题算进今日题数、PK 和大富翁（连对 5 题 +1 骰子等，规则和以前一样）
// 用到 app.js 的全局：S, pid, PROFILES, setup, mode, phase, cur, setMode, newQuestion, renderTabs, renderAll, save, today, esc, speak, record
(function(){

var CFG = {PER:10, FORCE:3, CLEAR:2, GOALS:[10, 20, 30, 50], GOAL_DEF:20};
// PER：每轮几题　FORCE：连续几轮新题不复习就强制做错题本　CLEAR：错题连续答对几次移出错题本

var LEVELS = ["N5", "N4", "N3", "N2", "N1"];
// 每个级别真实考试里有的题型
var LT = {
  N5:["v1","v0","v2","v3","g1","g2","g3","r1","r2","r6","l1","l2","l4"],
  N4:["v1","v0","v2","v3","v4","g1","g2","g3","r1","r2","r6","l1","l2","l4"],
  N3:["v1","v0","v2","v3","v4","g1","g2","g3","r1","r2","r3","r6","l1","l2","l3","l4"],
  N2:["v1","v0","v2","v3","v4","g1","g2","g3","r1","r2","r4","r5","r6","l1","l2","l3","l4","l5"],
  N1:["v1","v2","v3","v4","g1","g2","g3","r1","r2","r3","r4","r5","r6","l1","l2","l3","l4","l5"]
};
var TYPES = {
  v1:"漢字読み", v0:"表記", v2:"文脈規定", v3:"言い換え類義", v4:"用法",
  g1:"文法形式の判断", g2:"文の組み立て（★排序）", g3:"文章の文法",
  r1:"内容理解（短文）", r2:"内容理解（中文）", r3:"内容理解（長文）", r4:"統合理解", r5:"主張理解（長文）", r6:"情報検索",
  l1:"課題理解", l2:"ポイント理解", l3:"概要理解", l4:"即時応答", l5:"統合理解（聴解）"
};
var DESC = {
  v1:"选划线汉字词的读音", v0:"选划线假名的汉字写法", v2:"句子填空，选最合适的词", v3:"选和划线部分意思最接近的", v4:"选这个词用得正确的句子",
  g1:"句子填空，选正确的语法", g2:"四个词排成句子，回答★处是哪个", g3:"读文章，选填入空格的词句",
  r1:"短文", r2:"中等长度的文章", r3:"长文", r4:"比较 A、B 两篇文章", r5:"读评论文章，理解作者主张", r6:"从通知、广告里找信息",
  l1:"听完判断接下来要做什么", l2:"听出理由、重点", l3:"听整体内容抓主旨（选项只有声音）", l4:"听一句话，选合适的回应（选项只有声音）", l5:"听多人讨论，综合判断"
};
var ASK = {g1:"选出最适合填入（　）的一项。", v1:"划线词的读音是哪一个？", v0:"划线部分用汉字怎么写？", v2:"选出最适合填入（　）的词。", v3:"选出和划线部分意思最接近的一项。"};

var SECTIONS = [
  ["🈶 文字・語彙", ["v1", "v0", "v2", "v3", "v4"]],
  ["🧩 文法", ["g1", "g2", "g3"]],
  ["📖 読解", ["r1", "r2", "r3", "r4", "r5", "r6"]],
  ["🎧 聴解", ["l1", "l2", "l3", "l4", "l5"]]
];
var AUDIO_OPTS = {l3:1, l4:1};
var TIPS2 = {
  v0: ["先想清楚这个词的意思，再找意思对应的汉字。", "注意形近字：析／折、店／広、提／堤。", "同音词要看句子意思：負う（承担）／追う（追赶）。"],
  g3: ["先通读全文，把握文章在说什么。", "看空格前后两句的逻辑关系：转折（しかし）、因果（だから）、补充（しかも）、换句话说（つまり）。",
       "注意句末表达：〜のだ、〜わけだ、〜のではないだろうか。", "「この」「その」等指示词，要找到它指的是前文哪一部分。"],
  r1: ["先看问题，再读文章。", "短文的答案常在最后一两句（结论）。", "通知、邮件类，先找「要读者做什么」「有什么变化」。"],
  r2: ["每段先抓中心句。", "「しかし」「つまり」「要するに」后面往往是重点。", "问下划线部分时，答案通常就在下划线的前后。"],
  r3: ["先看问题再读，带着问题找答案。", "区分作者的观点和别人的观点：「〜と言われている」是别人说的，「〜と思う」「〜のではないか」是作者的。", "最后一题常问全文主旨，选概括全文的。"],
  r4: ["先用一句话分别概括 A 和 B 的观点。", "问「共同点」就找两边都提到的内容；问「不同」就比较态度。", "排除只有一篇文章提到的内容。"],
  r5: ["找作者反复强调的观点。", "「〜べきだ」「〜のではないだろうか」「〜必要がある」是作者主张的信号。", "排除说得太绝对、或者只说了一部分的选项。"],
  r6: ["先看问题里的条件（时间、对象、费用、截止日期），再去资料里找。", "一定要看小字和注意事项：折扣、另付费用、报名方法。", "按条件一个个排除。"],
  l1: ["先看选项，预测要听什么。", "注意「まず」「先に」「その前に」，问的是第一件要做的事。", "小心被对方否定、改掉的计划。"],
  l2: ["先看问题，知道要听「理由」还是「什么」。", "真正的理由常在「実は」「ただ」「それが」后面。", "听到否定就排除那个选项。"],
  l3: ["边听边记关键词。", "问的是整体主旨，不是细节。", "开头和结尾最重要。"],
  l4: ["先判断说话人的意图：请求、道歉、惊讶、劝告、客气话。", "熟悉敬语和惯用说法。", "选项里重复原句单词的，往往是陷阱。"],
  l5: ["边听边记下每个选项的条件（优点、缺点）。", "注意最后谁做决定、决定了什么。", "一开始被提到的方案，后来常被否定。"]
};
var ses = null, QC = null, QK = "";

(function(){
  var css = document.createElement("style");
  css.textContent =
    ".n1u{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}" +
    ".n1slot{display:inline-block;min-width:3.2em;border-bottom:2px solid var(--accent);text-align:center;margin:0 3px;color:var(--gold);font-weight:bold}" +
    ".n1q{font-size:21px;margin:10px 0;line-height:2}" +
    ".n1p{background:#faf8f3;border:1px solid var(--line);border-radius:10px;padding:12px 14px;line-height:1.9;font-size:16px;margin:10px 0;max-height:460px;overflow:auto}" +

    ".n1sec{margin-top:14px}" +
    ".n1row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;margin-bottom:6px}";
  document.head.appendChild(css);
})();

// ===== 小工具 =====
function $n(id){ return document.getElementById(id); }
function h(s){ return typeof esc === "function" ? esc(String(s)) : String(s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); }
function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function isReady(){ return typeof setup !== "undefined" && !setup && typeof S === "object" && !!S; }
function curMode(){ try { return mode; } catch(e){ return ""; } }
function saveAll(){ try { if (typeof save === "function") save(); } catch(e){ console.error(e); } }
function lvOf(q){ return q.lv || "N1"; }

function allQ(){
  var a = (window.N1 && window.N1.Q) || [], b = window.N1Q || [], k = a.length + "/" + b.length;
  if (QC && QK === k) return QC;
  var seen = {};
  QC = a.concat(b).filter(function(q){ if (!q || !q.id || seen[q.id] || !TYPES[q.t]) return false; seen[q.id] = 1; return true; });
  QK = k;
  return QC;
}
function byId(id){ var Q = allQ(); for (var i = 0; i < Q.length; i++) if (Q[i].id === id) return Q[i]; return null; }
function tips(t){ return (window.N1 && window.N1.TIPS && window.N1.TIPS[t]) || TIPS2[t] || []; }
function tipsHtml(t){ return '<ul style="margin:6px 0;padding-left:20px">' + tips(t).map(function(x){ return '<li>' + h(x) + '</li>'; }).join("") + '</ul>'; }
function defLv(){ try { return (PROFILES && PROFILES[0] && pid === PROFILES[0].id) ? "N5" : "N1"; } catch(e){ return "N1"; } }

// 存在 S.n1 里，跟着练习册一起存档、云同步
function st(){
  var x = S.n1 || (S.n1 = {});
  x.seen = x.seen || {}; x.stat = x.stat || {}; x.wrong = x.wrong || {};
  x.mastered = x.mastered || 0; x.goal = x.goal || CFG.GOAL_DEF; x.sinceRev = x.sinceRev || 0;

  if (!x.lv || LEVELS.indexOf(x.lv) < 0) x.lv = defLv();
  if (!x.day || x.day.d !== today()) x.day = {d:today(), n:0};
  if (x.srs) { Object.keys(x.srs).forEach(function(id){ if (!x.wrong[id]) x.wrong[id] = {n:1, ok:0}; }); delete x.srs; }
  // 旧版的正确率统计都是 N1 的
  Object.keys(x.stat).forEach(function(k){ if (k.indexOf(":") < 0) { x.stat["N1:" + k] = x.stat[k]; delete x.stat[k]; } });
  return x;
}
function lvQ(){ var lv = st().lv; return allQ().filter(function(q){ return lvOf(q) === lv; }); }
function wrongIds(){
  var x = st(), lv = x.lv;
  return Object.keys(x.wrong).filter(function(id){ var q = byId(id); return q && lvOf(q) === lv; })
    .sort(function(a, b){ return x.wrong[b].n - x.wrong[a].n; });
}
function forceDue(){ return st().sinceRev >= CFG.FORCE && wrongIds().length > 0; }

function ansIdx(q){ return q.t === "g2" ? q.ord[q.star] : q.a; }
function strip(s){ return String(s).replace(/[【】]/g, ""); }
function mark(s){ return h(s).replace(/【(.+?)】/g, '<u class="n1u">$1</u>').replace(/（　）/g, '<span class="blank">　　</span>'); }
function para(s){ return h(s).replace(/（([０-９0-9]+)）/g, '<b style="color:var(--gold)">（$1）</b>').replace(/\n/g, "<br>"); }
function fullText(q){
  if (q.t === "g2") return q.pre + q.ord.map(function(k){ return q.o[k]; }).join("") + q.post;
  if (q.t === "v4") return q.o[q.a];
  return strip(q.q).replace("（　）", q.o[q.a]);
}
function slots(q, fill){
  return [0, 1, 2, 3].map(function(k){
    var star = k === q.star;
    if (fill) return '<span class="n1slot" style="min-width:0;padding:0 4px;color:' + (star ? 'var(--gold)' : 'var(--ink)') + '">' + h(q.o[q.ord[k]]) + (star ? '★' : '') + '</span>';
    return '<span class="n1slot">' + (star ? '★' : '　') + '</span>';
  }).join("");
}
function snippet(q){

  var s = q.w || (q.t === "g2" ? q.pre + "＿＿★＿＿" + q.post : (q.t.charAt(0) === "l" ? (q.s && q.s[0] ? q.s[0][1] : "") : strip(q.q || "")));
  return s.length > 34 ? s.slice(0, 34) + "…" : s;
}

// 答完后：句子意思 + 单词 + 每个选项的读音、意思、什么时候用、类似说法
function noteHtml(q, right, k){
  var N0 = (window.N1NOTE || {})[q.id] || {}, G = window.N1GRAM || {}, out = "";
  var zh = q.zh || N0.zh, wn = q.wn || N0.w, on = q.on || N0.o;
  if (zh) out += '<div class="row"><span class="lbl">句子意思</span>' + h(zh) + '</div>';
  if (wn) out += '<div class="row"><span class="lbl">单词</span><b>' + h(wn.w) + '</b>' + (wn.r ? '（' + h(wn.r) + '）' : '') + '＝' + h(wn.m) +
    (wn.s ? '<div class="muted">类似说法：' + h(wn.s) + '</div>' : '') + '</div>';
  var items = q.o.map(function(txt, i){ return (on && on[i]) || (q.t === "g1" ? G[txt] : null); });
  if (items.some(function(x){ return x; })) {
    out += '<div class="note" style="line-height:1.9"><b>选项逐个看</b>' + items.map(function(x, i){
      if (!x) return "";
      var mk = i === right ? '✅ ' : (i === k ? '❌ ' : '・');
      return '<div style="margin-top:6px">' + mk + '<b>' + h(x.w || q.o[i]) + '</b>' + (x.r ? '（' + h(x.r) + '）' : '') + (x.m ? '：' + h(x.m) : '') +
        (x.u ? '<div class="muted">　什么时候用：' + h(x.u) + '</div>' : '') +
        (x.s ? '<div class="muted">　类似说法：' + h(x.s) + '</div>' : '') + '</div>';
    }).join("") + '</div>';
  }
  return out;
}

// ===== 听力：浏览器朗读，男女声分开 =====
function jaVoices(){ try { return (speechSynthesis.getVoices() || []).filter(function(v){ return /^ja/i.test(v.lang); }); } catch(e){ return []; } }
function voiceFor(who){
  var vs = jaVoices(); if (!vs.length) return null;
  var re = /^M/.test(who) ? /otoya|hattori|ichiro|keita|daichi|male|男/i : /kyoko|o-ren|haruka|ayumi|nanami|mizuki|female|女/i;
  return vs.filter(function(v){ return re.test(v.name); })[0] || vs[0];
}
function play(slow){

  if (!ses) return;
  var q = ses.list[ses.i];
  if (!window.speechSynthesis) { alert("这个浏览器不支持朗读，听力题请用 Chrome 或 Safari"); return; }
  speechSynthesis.cancel();
  var lines = [];
  if (q.intro) lines.push(["N", q.intro]);
  (q.s || []).forEach(function(l){ lines.push(l); });
  if (q.q && q.t !== "l4") lines.push(["N", q.q]);
  if (AUDIO_OPTS[q.t]) ses.ord.forEach(function(k, i){ lines.push(["N", (i + 1) + "。" + q.o[k]]); });
  lines.forEach(function(l){
    var u = new SpeechSynthesisUtterance(l[1]);
    u.lang = "ja-JP"; u.rate = slow ? 0.75 : 0.95;
    var v = voiceFor(l[0]); if (v) u.voice = v;
    u.pitch = l[0] === "N" ? 1 : (/^M/.test(l[0]) ? 0.8 : (l[0] === "F2" ? 1.35 : 1.15));
    speechSynthesis.speak(u);
  });
}
function stop(){ try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch(e){} }
function scriptHtml(q, withOpts){
  var L = {M:"男", F:"女", M1:"男1", M2:"男2", F1:"女1", F2:"女2", N:"旁白"};
  return (q.intro ? '<div class="muted">' + h(q.intro) + '</div>' : '') +
    (q.s || []).map(function(l){ return '<div><b>' + (L[l[0]] || l[0]) + '：</b>' + h(l[1]) + '</div>'; }).join("") +
    (q.q ? '<div class="muted">问题：' + h(q.q) + '</div>' : '') +
    (withOpts && AUDIO_OPTS[q.t] ? ses.ord.map(function(k, i){ return '<div class="muted">' + (i + 1) + '. ' + h(q.o[k]) + '</div>'; }).join("") : '');
}

// ===== 页面（画在题目区 #q 里） =====
function view(html){
  var r = $n("res"); if (r) r.classList.add("hidden");
  var el = $n("q"); if (!el) return;
  el.innerHTML = html;
}

function back(){ return '<button class="btn" data-n1="home">返回 JLPT 首页</button>'; }

function home(){
  stop(); ses = null;
  var x = st(), Q = lvQ(), w = wrongIds().length, done = x.day.n >= x.goal, fd = forceDue(), A = allQ();
  var html = '<div class="qtop">JLPT练习</div><div class="qhead">📘 JLPT 考试练习</div>' +
    '<div class="btns" style="margin-top:6px">' + LEVELS.map(function(l){
      var n = A.filter(function(q){ return lvOf(q) === l; }).length;
      return '<button class="btn' + (l === x.lv ? ' main' : '') + '" data-n1="lv:' + l + '">' + l + ' <span style="font-size:12px;opacity:.75">' + n + ' 题</span></button>';
    }).join("") + '</div>';
  if (fd) {
    html += '<div class="task">📚 <b>这次要先做错题本！</b>已经连续练了 ' + x.sinceRev + ' 轮新题都没做错题回顾。先把 ' + x.lv + ' 的 ' + w + ' 道错题过一遍，做完再练新题。' +
      '<div class="btns"><button class="btn main" data-n1="go:sum">开始错题本（' + w + ' 题）</button></div></div>';
  } else if (w) {
    html += '<div class="muted" style="margin-top:6px">📒 ' + x.lv + ' 错题本 ' + w + ' 题 · 再练 ' + Math.max(1, CFG.FORCE - x.sinceRev) + ' 轮新题不做错题回顾，下次就会先强制做一次错题本。</div>';
  }
  html += '<div class="row" style="margin-top:10px">今日新题：<b>' + Math.min(x.day.n, x.goal) + ' / ' + x.goal + '</b>' +
    (x.day.n > x.goal ? '<span class="muted">（超前 ' + (x.day.n - x.goal) + ' 题）</span>' : '') +
    '　<span class="muted">每天目标</span> <select data-n1sel="goal">' +
    CFG.GOALS.map(function(g){ return '<option value="' + g + '"' + (g === x.goal ? ' selected' : '') + '>' + g + ' 题</option>'; }).join("") + '</select></div>' +
    '<div class="barw"><div style="width:' + Math.min(100, x.day.n / x.goal * 100) + '%"></div></div>';
  if (done && w && !fd) html += '<div class="cheer">🎉 今天的新题做完了！可以点「错题回顾」把错题再练一遍。</div>';
  html += '<div class="btns">' +
    '<button class="btn' + (fd || (done && w) ? '' : ' main') + '" data-n1="go:new">🎯 做新题（每轮 ' + CFG.PER + ' 题）</button>' +
    '<button class="btn' + (done && w && !fd ? ' main' : '') + '" data-n1="go:rev" ' + (w ? '' : 'disabled') + '>🔁 错题回顾（' + w + '）</button>' +
    '<button class="btn" data-n1="book">📒 错题本</button></div>' +
    '<div class="btns"><button class="btn" data-n1="tips">💡 解题技巧</button><button class="btn" data-n1="traps">⚠️ 易错点总结</button></div>';
  SECTIONS.forEach(function(sec){
    var ts = sec[1].filter(function(t){ return LT[x.lv].indexOf(t) >= 0; });
    if (!ts.length) return;
    html += '<div class="n1sec"><h3>' + sec[0] + '</h3>' + ts.map(function(t){
      var all = Q.filter(function(q){ return q.t === t; }), left = all.filter(function(q){ return !x.seen[q.id]; }).length, s = x.stat[x.lv + ":" + t];

      return '<div class="n1row"><div><b>' + TYPES[t] + '</b><div class="muted">' + DESC[t] + '</div></div>' +
        '<div style="text-align:right;white-space:nowrap"><div class="muted">' + all.length + ' 题 · 新题 ' + left + '</div>' +
        '<div class="muted">' + (s && s.n ? '正确率 ' + Math.round(s.ok / s.n * 100) + '%' : '还没练') + '</div>' +
        (all.length ? '<button class="mini" data-n1="go:' + t + '">练这类</button>' : '<span class="muted">题目准备中</span>') + '</div></div>';
    }).join("") + '</div>';
  });
  html += '<div class="muted" style="margin-top:10px">' + x.lv + ' 题库 ' + Q.length + ' 题 · 已移出错题本 ' + x.mastered + ' 题。' +
    '答错的题都汇总在错题本；连续练 ' + CFG.FORCE + ' 轮新题没做错题回顾，第 ' + (CFG.FORCE + 1) + ' 次会先强制做错题本；一道错题连续答对 ' + CFG.CLEAR + ' 次才移出。' +
    '这里的题不会出现在智能练习里，但会算进今日题数、PK 和大富翁骰子（连对 5 题 +1 骰子）。</div>';
  view(html);
}
function tipsPage(){
  var x = st();
  view('<div class="qhead">💡 解题技巧（' + x.lv + '）</div>' + SECTIONS.map(function(sec){
    var ts = sec[1].filter(function(t){ return LT[x.lv].indexOf(t) >= 0; });
    if (!ts.length) return "";
    return '<h3>' + sec[0] + '</h3>' + ts.map(function(t){
      return '<details class="tip"><summary>' + TYPES[t] + '</summary><div class="tipb">' + tipsHtml(t) + '</div></details>';
    }).join("");
  }).join("") + '<div class="btns">' + back() + '</div>');
}
function trapsPage(){
  var x = st(), T = x.lv === "N1" ? ((window.N1 && window.N1.TRAPS) || []) : ((window.JLPT_TRAPS || {})[x.lv] || []);
  view('<div class="qhead">⚠️ 易错点总结（' + x.lv + '）</div><div class="muted">这个级别最常见的「长得像、意思不一样」，考前一定要过一遍。</div>' +
    (T.length ? T.map(function(t){
      return '<details class="tip"><summary>' + h(t.t) + '</summary><div class="tipb"><ul style="margin:6px 0;padding-left:20px">' +
        t.d.map(function(s){ return '<li>' + h(s) + '</li>'; }).join("") + '</ul></div></details>';
    }).join("") : '<div class="muted" style="margin-top:8px">这个级别的易错点总结准备中。</div>') +
    '<div class="btns">' + back() + '</div>');
}
function bookPage(){
  var x = st(), ids = wrongIds();

  if (!ids.length) { view('<div class="qhead">📒 错题本（' + x.lv + '）</div><div class="cheer">错题本是空的，继续保持！</div><div class="btns">' + back() + '</div>'); return; }
  var rows = ids.map(function(id){
    var q = byId(id), w = x.wrong[id];
    return '<tr><td>' + TYPES[q.t] + '</td><td>' + h(snippet(q)) + '</td><td>错 ' + w.n + ' 次' + (w.ok ? '<div class="muted">已连对 ' + w.ok + '/' + CFG.CLEAR + '</div>' : '') + '</td></tr>';
  }).join("");
  view('<div class="qhead">📒 错题本（' + x.lv + '，' + ids.length + ' 题）</div><div class="muted">按错的次数排列，错得越多越靠前。</div>' +
    '<div class="btns"><button class="btn main" data-n1="go:rev">🔁 全部回顾</button>' + back() + '</div>' +
    '<table><tr><th>题型</th><th>题目</th><th>次数</th></tr>' + rows + '</table>');
}

// ===== 一轮练习 =====
function startSes(kind){
  stop();
  var x = st(), Q = lvQ(), list, review = false, forced = false;
  // 连续 3 轮新题没复习 → 这次先强制做错题本
  if (kind !== "rev" && kind !== "sum" && forceDue()) { kind = "sum"; forced = true; }
  if (kind === "rev" || kind === "sum") {
    list = wrongIds().map(byId);
    review = true;
  } else if (kind === "new") {
    list = shuf(Q.filter(function(q){ return !x.seen[q.id]; })).slice(0, CFG.PER);
  } else {
    var pool = Q.filter(function(q){ return q.t === kind; });
    var unseen = pool.filter(function(q){ return !x.seen[q.id]; }), seen = pool.filter(function(q){ return x.seen[q.id]; });
    list = shuf(unseen).concat(shuf(seen)).slice(0, CFG.PER);
  }
  if (!list.length) {
    view('<div class="cheer">' + (kind === "new" ? x.lv + ' 题库里的新题都做完了！可以按题型重练，或者做错题回顾。新题会在下一批题库加进来后出现。' : '现在没有可以练的题。') + '</div><div class="btns">' + back() + '</div>');
    return;
  }
  if (review) x.sinceRev = 0; else x.sinceRev++;
  saveAll();

  ses = {list:list, i:0, ok:0, done:false, kind:kind, review:review, forced:forced};
  showQ();
}
function showQ(){
  stop();
  var q = ses.list[ses.i], body = "", ask = "";
  ses.done = false;
  ses.ord = shuf(q.o.map(function(_, k){ return k; }));
  var head = (ses.forced && ses.i === 0 ? '<div class="task">📚 已经连续练了 ' + CFG.FORCE + ' 轮新题没复习，先把错题本做完，再继续练新题。</div>' : '') +
    '<div class="qtop">' + lvOf(q) + ' · ' + TYPES[q.t] + ' · 第 ' + (ses.i + 1) + ' / ' + ses.list.length + ' 题' +
    (ses.forced ? ' · 📚 强制错题本' : ses.review ? ' · 🔁 错题回顾' : '') + '</div>';
  if (q.t === "g2") {
    body = '<div class="n1q">' + h(q.pre) + slots(q, false) + h(q.post) + '</div>';
    ask = "把四个选项排成正确的句子，★处应该放哪一个？";
  } else if (q.t === "v4") {
    body = '<div class="n1q"><b style="font-size:28px">' + h(q.w) + '</b></div>';
    ask = "下面哪一句里，这个词用得正确？";
  } else if (q.t.charAt(0) === "l") {
    body = '<div class="n1p">🎧 ' + (q.intro ? h(q.intro) : '听录音，选出最合适的回答。') +
      '<div class="btns" style="margin-top:8px"><button class="btn main" data-n1="play">▶ 播放</button><button class="btn" data-n1="slow">🐢 慢速</button><button class="btn" data-n1="stop">⏹ 停止</button>' +
      (AUDIO_OPTS[q.t] ? '<button class="btn" data-n1="showopt">显示选项文字</button>' : '') + '</div>' +
      '<details class="tip"><summary>显示原文（建议先听再看）</summary><div class="tipb">' + scriptHtml(q, false) + '</div></details></div>';
    ask = q.t === "l4" ? "听一句话，选出最合适的回应。" : h(q.q) + (AUDIO_OPTS[q.t] ? "（选项会在录音最后读出）" : "");
  } else if (q.p) {
    body = '<div class="n1p">' + para(q.p) + '</div><div class="n1q" style="font-size:18px">' + mark(q.q) + '</div>';
  } else {
    body = '<div class="n1q">' + mark(q.q) + '</div>';
    ask = ASK[q.t] || "";
  }
  var opts = ses.ord.map(function(k, i){
    var txt = AUDIO_OPTS[q.t] ? '<b>' + (i + 1) + '</b> <span class="n1ot" style="display:none">' + h(q.o[k]) + '</span>' : h(q.o[k]);
    return '<button class="opt" data-n1="ans:' + k + '">' + txt + '</button>';

  }).join("");
  view(head + body + (ask ? '<div class="muted">' + ask + '</div>' : '') + opts + '<div id="n1-fb"></div>');
}
function answer(k){
  if (!ses || ses.done) return;
  ses.done = true;
  var q = ses.list[ses.i], right = ansIdx(q), good = k === right, x = st(), msg = "";
  if (!x.seen[q.id]) x.day.n++;
  x.seen[q.id] = (x.seen[q.id] || 0) + 1;
  var key = lvOf(q) + ":" + q.t, sc = x.stat[key] || (x.stat[key] = {n:0, ok:0}); sc.n++; if (good) sc.ok++;
  var w = x.wrong[q.id];
  if (!good) {
    if (w) { w.n++; w.ok = 0; } else x.wrong[q.id] = {n:1, ok:0};
    msg = "已加入错题本（错 " + x.wrong[q.id].n + " 次）。";
  } else if (w) {
    w.ok++;
    if (w.ok >= CFG.CLEAR) { delete x.wrong[q.id]; x.mastered++; msg = "连续答对 " + CFG.CLEAR + " 次，移出错题本！"; }
    else msg = "答对了！再答对 " + (CFG.CLEAR - w.ok) + " 次就移出错题本。";
  }
  if (good) ses.ok++;
  // 算进今日题数、PK、大富翁骰子（不传题型，所以不进熟练度、不进智能练习）
  var cheers = [];
  try { if (typeof window.record === "function") cheers = window.record(good, []) || []; } catch(err){ console.error(err); }
  saveAll();
  try { if (typeof renderAll === "function") renderAll(); } catch(err){ console.error(err); }

  var box = $n("q");
  box.querySelectorAll(".opt").forEach(function(b){
    b.disabled = true;
    var kk = +b.getAttribute("data-n1").slice(4);
    if (kk === right) b.classList.add("right");
    if (kk === k && !good) b.classList.add("wrong");

  });
  box.querySelectorAll(".n1ot").forEach(function(s){ s.style.display = ""; });
  var extra = "";
  if (["g1", "g2", "v1", "v0", "v2", "v3", "v4"].indexOf(q.t) >= 0) {
    var full = q.t === "g2" ? h(q.pre) + slots(q, true) + h(q.post)
      : (q.t === "v4" ? h(q.o[q.a]) : mark(q.q).replace('<span class="blank">　　</span>', '<b>' + h(q.o[q.a]) + '</b>'));
    extra = '<div class="row"><span class="lbl">完整句子</span>' + full + ' <button class="mini" data-n1="say" data-t="' + h(fullText(q)) + '">🔊</button></div>';
  } else if (q.t.charAt(0) === "l") {
    extra = '<details class="tip" open><summary>听力原文</summary><div class="tipb">' + scriptHtml(q, true) + '</div></details>';
  }
  $n("n1-fb").innerHTML = (good ? '<div class="ok-h">✅ 正确！</div>' : '<div class="ng-h">❌ 正确答案是「' + h(q.o[right]) + '」</div>') + extra + noteHtml(q, right, k) +
    (q.ex ? '<div class="note"><b>解析</b>　' + h(q.ex) + '</div>' : '') +
    (q.trap ? '<div class="diag"><b>⚠️ 易错点</b>　' + h(q.trap) + '</div>' : '') +
    '<details class="tip"><summary>💡 这类题的解题技巧</summary><div class="tipb">' + tipsHtml(q.t) + '</div></details>' +
    cheers.map(function(c){ return '<div class="celebrate">' + c + '</div>'; }).join("") +
    (msg ? '<div class="muted" style="margin-top:6px">' + msg + '</div>' : '') +
    '<div class="btns"><button class="btn main" data-n1="next">' + (ses.i + 1 < ses.list.length ? '下一题' : '看结果') + '</button></div>';
}
function nextQ(){
  stop();
  if (!ses) return home();
  ses.i++;
  if (ses.i < ses.list.length) return showQ();
  var x = st(), n = ses.list.length, ok = ses.ok, p = Math.round(ok / n * 100), kind = ses.kind, forced = ses.forced, w = wrongIds().length, done = x.day.n >= x.goal;
  ses = null;
  var title = forced ? "📚 强制错题本完成！现在可以继续练新题了。" : kind === "sum" ? "📚 错题本完成！" : (kind === "rev" ? "🔁 错题回顾完成！" : "本轮完成！");
  var btns = "";
  if (kind !== "rev" && kind !== "sum") btns += '<button class="btn' + (done && w ? '' : ' main') + '" data-n1="go:' + kind + '">再来一轮</button>';
  else btns += '<button class="btn main" data-n1="go:new">🎯 继续做新题</button>';
  if (w) btns += '<button class="btn' + (done && w && kind !== "rev" && kind !== "sum" ? ' main' : '') + '" data-n1="go:rev">🔁 错题回顾（' + w + '）</button>';
  view('<div class="celebrate">' + title + ' 答对 ' + ok + ' / ' + n + '（' + p + '%）</div>' +
    (done && kind !== "rev" && kind !== "sum" ? '<div class="cheer">🎉 今天的 ' + x.goal + ' 道新题已经做完了！' + (w ? '趁热把错题回顾一遍吧。' : '') + '</div>' : '') +

    '<div>' + (p >= 80 ? '非常好！继续保持。' : p >= 60 ? '不错！把错题的「易错点」再看一遍。' : '这一轮有点难，先看看「解题技巧」和「易错点总结」。') + '</div>' +
    '<div class="btns">' + btns + '<button class="btn" data-n1="traps">⚠️ 易错点总结</button>' + back() + '</div>');
}

// ===== 接进学习模式（题型栏里加「JLPT练习」） =====
function enter(){
  try { phase = "none"; cur = {type:"none"}; } catch(e){}
  home();
  try { if (typeof renderAll === "function") renderAll(); } catch(e){ console.error(e); }
}
function hook(){
  if (typeof window.renderTabs === "function" && !window.renderTabs.__n1) {
    var rt = window.renderTabs;
    var w1 = function(){
      var r = rt.apply(this, arguments);
      var el = $n("tabs");
      if (el && !el.querySelector("#tab-n1")) {
        var b = document.createElement("button");
        b.id = "tab-n1"; b.className = "tab" + (curMode() === "n1" ? " on" : ""); b.textContent = "JLPT练习";
        b.onclick = function(){ if (typeof setMode === "function") setMode("n1"); };
        el.appendChild(b);
      }
      return r;
    };
    w1.__n1 = true; window.renderTabs = w1;
  }
  if (typeof window.newQuestion === "function" && !window.newQuestion.__n1) {
    var nq = window.newQuestion;
    var w2 = function(){ if (curMode() === "n1") return enter(); return nq.apply(this, arguments); };
    w2.__n1 = true; window.newQuestion = w2;
  }
}

hook();
setInterval(function(){
  hook();
  var t = $n("tab-n1");
  if (t && t.textContent !== "JLPT练习") t.textContent = "JLPT练习";
  if (isReady() && $n("tabs") && !t && typeof renderTabs === "function") { try { renderTabs(); } catch(e){} }
}, 1500);

// ===== 所有按钮 =====
document.addEventListener("click", function(e){
  var b = e.target.closest && e.target.closest("[data-n1]");
  if (!b || !isReady()) return;
  var a = b.getAttribute("data-n1");
  if (a === "home") return home();
  if (a === "tips") return tipsPage();
  if (a === "traps") return trapsPage();
  if (a === "book") return bookPage();
  if (a === "next") return nextQ();
  if (a === "play") return play(false);
  if (a === "slow") return play(true);
  if (a === "stop") return stop();
  if (a === "showopt") { document.querySelectorAll("#q .n1ot").forEach(function(s){ s.style.display = ""; }); return; }
  if (a === "say") { if (typeof speak === "function") speak(b.getAttribute("data-t")); return; }
  if (a.indexOf("lv:") === 0) { st().lv = a.slice(3); saveAll(); return home(); }
  if (a.indexOf("go:") === 0) return startSes(a.slice(3));
  if (a.indexOf("ans:") === 0) return answer(+a.slice(4));
});
document.addEventListener("change", function(e){
  var s = e.target.closest && e.target.closest("[data-n1sel]");
  if (!s || !isReady()) return;
  st().goal = +s.value; saveAll(); home();
});


})();
