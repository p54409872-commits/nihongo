// gram.js — 📚 技巧讲堂：先学知识卡，再用多种题型反复练
// 入口在「技巧手册」页面最上面；练习时切到自己的模式 "gram"（和 n1.js 一样的做法）
// 答题会调用 window.record(good, [])：算进今日题数、PK、大富翁骰子，不进熟练度
// 进度存在 S.gram：best 最好成绩，cnt 练了几轮，wrong 错题，hard 是否包含挑战题
(function(){

var PER = 10, WRONG_MAX = 3;
var curL = "", ses = null;
var TYPE = {judge:"✅❌ 这句话对吗？", choose:"✏️ 选出最合适的一项", fill:"⌨️ 在（　）里填一个假名", tr:"🇨🇳 选出正确的中文意思", rev:"🇯🇵 选出正确的日语", err:"🔍 哪一部分错了？点一下"};

function L(){ return window.GRAM_LESSONS || []; }
function lesson(id){ return L().filter(function(x){ return x.id === id; })[0]; }
function $g(id){ return document.getElementById(id); }
function h(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); }
function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function isReady(){ return typeof setup !== "undefined" && !setup && typeof S === "object" && !!S; }
function curMode(){ try { return mode; } catch(e){ return ""; } }
function saveAll(){ try { if (typeof save === "function") save(); } catch(e){ console.error(e); } }
function st(){ var x = S.gram || (S.gram = {}); x.best = x.best || {}; x.cnt = x.cnt || {}; x.wrong = x.wrong || {}; return x; }
function defHard(){ try { return !(PROFILES && PROFILES[0] && PROFILES[0].id === pid); } catch(e){ return true; } }
function hardOn(){ var x = st(); return x.hard == null ? defHard() : !!x.hard; }
function say(t){ return ' <button class="mini" data-gsay="' + h(t) + '">🔊</button>'; }
function blank(s){ return h(s).replace("（　）", '<span class="blank">　</span>'); }
function pool(ls){ var hd = hardOn(); return ls.q.filter(function(q){ return hd || !q.h; }); }
function wrongOf(id){ var x = st(), ls = lesson(id); return ls ? pool(ls).filter(function(q){ return x.wrong[q.id]; }) : []; }
function kata2hira(s){ return String(s).replace(/[\u30a1-\u30f6]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }

// ===== 技巧手册页面上的入口 =====
function onTips(){ var t = document.querySelector("#tabs .tab.on"); return !!(t && /技巧手册/.test(t.textContent)); }
function entryHtml(){
  var x = st();
  return '<div class="qhead">📚 技巧讲堂</div><div class="muted">先读知识卡，再用判断、选择、填空、翻译、找错反复练。每轮 ' + PER + ' 题，连对 5 题 +1 骰子。</div>' +
    L().map(function(ls){
      var c = x.cnt[ls.id] || 0, w = wrongOf(ls.id).length;
      return '<div class="unit" data-gr="open:' + ls.id + '" style="margin-top:8px;background:#fff"><div><b>' + h(ls.title) + '</b><div class="muted">' + h(ls.sub) + '</div></div>' +
        '<div class="ur muted">' + (c ? '练过 ' + c + ' 轮<br>最好 ' + x.best[ls.id] + ' / ' + PER : '还没练') + (w ? '<br>错题 ' + w : '') + '</div></div>';
    }).join("");
}
function inject(){
  if (!isReady()) return;
  var q = $g("q"); if (!q) return;
  var e = $g("gr-entry");
  if (!(onTips() && curMode() !== "gram")) { if (e) e.remove(); return; }
  if (!e) { e = document.createElement("div"); e.id = "gr-entry"; e.className = "box"; e.style.background = "var(--gold-bg)"; e._h = ""; q.insertBefore(e, q.firstChild); }
  var html = entryHtml();
  if (e._h !== html) { e._h = html; e.innerHTML = html; }
}
function backTips(){
  ses = null;
  var b = Array.prototype.slice.call(document.querySelectorAll("#tabs .tab")).filter(function(x){ return /技巧手册/.test(x.textContent); })[0];
  if (b) b.click();
}

// ===== 页面 =====
function view(html){
  var r = $g("res"); if (r) r.classList.add("hidden");
  var el = $g("q"); if (el) el.innerHTML = html;
}
function card(){
  ses = null;
  var ls = lesson(curL); if (!ls) return backTips();
  var x = st(), w = wrongOf(ls.id).length;
  view('<div class="qtop">📚 技巧讲堂</div><div class="qhead">' + h(ls.title) + '</div><div class="muted">' + h(ls.sub) + '</div>' +
    '<div class="tipb">' + ls.card + '</div>' +
    '<div class="row"><label><input type="checkbox" data-grsel="hard"' + (hardOn() ? ' checked' : '') + '> 包含挑战题（〜くする／〜にする 等）</label></div>' +
    '<div class="btns"><button class="btn main" data-gr="go">✏️ 学完了，开始练习（' + PER + ' 题）</button>' +
    (w ? '<button class="btn" data-gr="wrong">🔁 只练错题（' + w + '）</button>' : '') +
    '<button class="btn" data-gr="back">返回技巧手册</button></div>' +
    (x.cnt[ls.id] ? '<div class="muted">已经练了 ' + x.cnt[ls.id] + ' 轮，最好成绩 ' + x.best[ls.id] + ' / ' + PER + '</div>' : ''));
  window.scrollTo(0, ($g("q") || document.body).offsetTop - 10);
}

// 每轮抽题：先带上最多 3 道错题，其余尽量每题用不同的词
function pick(ls, onlyWrong){
  var x = st(), p = pool(ls), wr = p.filter(function(q){ return x.wrong[q.id]; });
  if (onlyWrong) return shuf(wr).slice(0, PER);
  var out = [], usedW = {}, usedId = {};
  function add(q, distinct){
    if (out.length >= PER || usedId[q.id] || (distinct && usedW[q.w])) return;
    out.push(q); usedId[q.id] = 1; usedW[q.w] = 1;
  }
  shuf(wr).slice(0, WRONG_MAX).forEach(function(q){ add(q, true); });
  var rest = shuf(p);
  rest.forEach(function(q){ add(q, true); });
  rest.forEach(function(q){ add(q, false); });
  return shuf(out);
}
function start(onlyWrong){
  var ls = lesson(curL); if (!ls) return;
  var list = pick(ls, onlyWrong);
  if (!list.length) return card();
  ses = {ls:ls, list:list, i:0, ok:0, bad:[], done:false, only:!!onlyWrong};
  showQ();
}
function fullOf(q){
  if (q.t === "judge") return q.ok ? q.s : q.fix;
  if (q.t === "choose") return q.s.replace("（　）", q.o[q.a]);
  if (q.t === "fill") return q.full;
  if (q.t === "tr") return q.s;
  if (q.t === "rev") return q.o[q.a];
  return q.fix;
}
function showQ(){
  var q = ses.list[ses.i]; ses.done = false;
  var head = '<div class="qtop">📚 ' + h(ses.ls.title) + (ses.only ? ' · 🔁 错题' : '') + ' · 第 ' + (ses.i + 1) + ' / ' + ses.list.length + ' 题</div><div class="qhead">' + TYPE[q.t] + '</div>';
  var body = "";
  if (q.t === "judge") {
    body = '<div style="font-size:22px;margin:10px 0">' + h(q.s) + say(q.s) + '</div>' +
      '<div class="btns"><button class="btn opt" style="flex:1;text-align:center" data-gr="ans:1">⭕ 对</button><button class="btn opt" style="flex:1;text-align:center" data-gr="ans:0">❌ 不对</button></div>';
  } else if (q.t === "fill") {
    body = '<div style="font-size:22px;margin:10px 0">' + blank(q.s) + '</div>' +
      '<div class="inputrow"><input type="text" id="gr-in" autocomplete="off" placeholder="输入一个假名"><button class="btn main" data-gr="fillok">确定</button></div>';
  } else if (q.t === "err") {
    body = '<div style="font-size:20px;margin:10px 0">' + q.seg.map(function(s, k){ return '<button class="btn opt" style="display:inline-block;width:auto;margin:4px" data-gr="ans:' + k + '">' + h(s) + '</button>'; }).join("") + '</div>';
  } else {
    var ord = shuf(q.o.map(function(_, k){ return k; }));
    body = '<div style="font-size:21px;margin:10px 0">' + (q.t === "rev" ? h(q.s) : blank(q.s) + (q.t === "tr" ? say(q.s) : '')) + '</div>' +
      ord.map(function(k){ return '<button class="opt" data-gr="ans:' + k + '">' + h(q.o[k]) + '</button>'; }).join("");
  }
  view(head + body + '<div id="gr-fb"></div>');
  var inp = $g("gr-in");
  if (inp) { inp.focus(); inp.onkeydown = function(e){ if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); checkFill(); } }; }
}
function checkFill(){
  if (!ses || ses.done) return;
  var q = ses.list[ses.i], v = kata2hira((($g("gr-in") || {}).value || "").replace(/\s/g, ""));
  if (!v) return;
  answer(q.ans.indexOf(v) >= 0, v);
}
function choose(k){
  if (!ses || ses.done) return;
  var q = ses.list[ses.i], good;
  if (q.t === "judge") good = (k === 1) === !!q.ok;
  else if (q.t === "err") good = k === q.bad;
  else good = k === q.a;
  answer(good, k);
}
function answer(good, k){
  ses.done = true;
  var q = ses.list[ses.i], x = st();
  if (good) { ses.ok++; delete x.wrong[q.id]; }
  else { x.wrong[q.id] = (x.wrong[q.id] || 0) + 1; ses.bad.push(q); }
  var cheers = [];
  try { if (typeof window.record === "function") cheers = window.record(good, []) || []; } catch(e){ console.error(e); }
  saveAll();
  try { if (typeof renderAll === "function") renderAll(); } catch(e){ console.error(e); }

  // 标出对错
  var box = $g("q");
  box.querySelectorAll("[data-gr^='ans:']").forEach(function(b){
    b.disabled = true;
    var kk = +b.getAttribute("data-gr").slice(4);
    var right = q.t === "judge" ? ((kk === 1) === !!q.ok) : (q.t === "err" ? kk === q.bad : kk === q.a);
    if (right) b.classList.add("right");
    if (kk === k && !good) b.classList.add("wrong");
  });
  var fo = box.querySelector("[data-gr='fillok']"); if (fo) fo.disabled = true;
  var inp = $g("gr-in"); if (inp) inp.disabled = true;

  var full = fullOf(q), ans = "";
  if (!good) {
    if (q.t === "judge") ans = q.ok ? "这句话是对的。" : "这句话不对。";
    else if (q.t === "fill") ans = "应该填「" + q.ans[0] + "」。";
    else if (q.t === "err") ans = "错的是「" + q.seg[q.bad] + "」。";
    else ans = "正确答案是「" + q.o[q.a] + "」。";
  }
  $g("gr-fb").innerHTML = (good ? '<div class="ok-h">✅ 正确！</div>' : '<div class="ng-h">❌ ' + h(ans) + '</div>') +
    (q.t === "rev" || q.t === "tr" ? '' : '<div class="row"><span class="lbl">正确句子</span><b style="font-size:18px">' + h(full) + '</b>' + say(full) + '</div>') +
    (q.t === "rev" ? '<div class="row"><span class="lbl">日语</span><b style="font-size:18px">' + h(full) + '</b>' + say(full) + '</div>' : '') +
    '<div class="row"><span class="lbl">意思</span>' + h(q.zh) + '</div>' +
    '<div class="note"><b>💡 为什么</b>　' + h(q.why) + '</div>' +
    '<details class="tip"><summary>📖 重看知识卡</summary><div class="tipb">' + ses.ls.card + '</div></details>' +
    cheers.map(function(c){ return '<div class="celebrate">' + c + '</div>'; }).join("") +
    '<div class="btns"><button class="btn main" data-gr="next">' + (ses.i + 1 < ses.list.length ? '下一题' : '看结果') + '</button></div>';
}
function nextQ(){
  if (!ses) return card();
  ses.i++;
  if (ses.i < ses.list.length) return showQ();
  var x = st(), id = ses.ls.id, n = ses.list.length, ok = ses.ok;
  if (!ses.only) { x.cnt[id] = (x.cnt[id] || 0) + 1; x.best[id] = Math.max(x.best[id] || 0, ok); }
  saveAll();
  var bad = ses.bad, w = wrongOf(id).length;
  view('<div class="celebrate">📚 ' + h(ses.ls.title) + '：答对 ' + ok + ' / ' + n + '</div>' +
    '<div>' + (ok === n ? '全对！这个知识点已经掌握了 🎉' : ok >= n * 0.7 ? '不错！把下面的错题再看一遍。' : '再读一遍知识卡，然后再练一轮吧。') + '</div>' +
    (bad.length ? '<h3>这一轮的错题</h3>' + bad.map(function(q){ return '<div class="ex"><b>' + h(fullOf(q)) + '</b>' + say(fullOf(q)) + '<div class="muted">' + h(q.zh) + '　' + h(q.why) + '</div></div>'; }).join("") : '') +
    '<div class="btns"><button class="btn main" data-gr="go">再练一轮</button>' +
    (w ? '<button class="btn" data-gr="wrong">🔁 只练错题（' + w + '）</button>' : '') +
    '<button class="btn" data-gr="card">📖 重看知识卡</button><button class="btn" data-gr="back">返回技巧手册</button></div>');
  ses = null;
}

// ===== 接进页面（模式 "gram"，和 n1.js 一样）=====
function enter(){
  try { phase = "none"; cur = {type:"none"}; } catch(e){}
  card();
  try { if (typeof renderAll === "function") renderAll(); } catch(e){ console.error(e); }
}
function open(id){
  curL = id;
  if (typeof setMode === "function") setMode("gram"); else card();
}
function hook(){
  if (typeof window.newQuestion === "function" && !window.newQuestion.__gram) {
    var nq = window.newQuestion;
    var w = function(){ if (curMode() === "gram") return enter(); return nq.apply(this, arguments); };
    w.__gram = true; window.newQuestion = w;
  }
}
hook();
setInterval(function(){ hook(); inject(); }, 1000);
var pend = false;
new MutationObserver(function(){
  if (pend) return; pend = true;
  requestAnimationFrame(function(){ pend = false; try { inject(); } catch(e){ console.error(e); } });
}).observe(document.body, {childList:true, subtree:true});

// ===== 按钮 =====
document.addEventListener("click", function(e){
  var s = e.target.closest && e.target.closest("[data-gsay]");
  if (s) { e.preventDefault(); if (typeof speak === "function") speak(s.getAttribute("data-gsay")); return; }
  var b = e.target.closest && e.target.closest("[data-gr]");
  if (!b || !isReady()) return;
  var a = b.getAttribute("data-gr");
  if (a.indexOf("open:") === 0) return open(a.slice(5));
  if (a === "go") return start(false);
  if (a === "wrong") return start(true);
  if (a === "card") return card();
  if (a === "back") return backTips();
  if (a === "next") return nextQ();
  if (a === "fillok") return checkFill();
  if (a.indexOf("ans:") === 0) return choose(+a.slice(4));
});
document.addEventListener("change", function(e){
  var c = e.target.closest && e.target.closest("[data-grsel='hard']");
  if (!c || !isReady()) return;
  st().hard = !!c.checked; saveAll(); card();
});

})();
