// mono-modes.js — 大富翁：每圈换规则、套圈和经济危机、随机事件、三语题目（日语优先，可翻译）
// 依赖：mono.js（window.MONO 接口和 window.MONO_X 钩子）、mono-world.js / mono-world2.js（window.MW 数据）
(function(){

var DAY = 86400000, COOP_DAYS = 3, EV_MAX = 2, EV_P = 0.2, PER_OK = 300, ALL_OK = 500, COOP_COIN = 800, DISNEY_COIN = 3000;

var THEMES = {
  rent:    {e:"🔥", n:"涨租投资圈", d:"别人停在你的首都，过路费 ×2；你追加投资时，银行额外送 20%。"},
  treasure:{e:"💎", n:"寻宝圈", d:"宝物藏在世界上某个国家。每次停下都会得到一条日语提示，走到那个国家（首都或城市都算）就能挖到宝！"},
  coop:    {e:"🤝", n:"合作圈", d:"向对方发起合作挑战。两人都答对、而且偷偷选了一样的奖励，才能一起拿到；选得不一样就谈崩了。对方有 3 天时间回应。"},
  tour:    {e:"📸", n:"旅游圈", d:"停在一个国家时，回答当地景点和打卡地的题。每答对一题 +300，3 题全对可以选 🎲+1 或 💰+500。", data:1},
  food:    {e:"🍜", n:"美食圈", d:"停在一个国家时，回答当地美食和特别味道的题。每答对一题 +300，3 题全对可以选 🎲+1 或 💰+500。", data:1},
  study:   {e:"🎓", n:"留学圈", d:"停在一个国家时，回答当地有名大学的题，了解建校年份和世界排名。每答对一题 +300，3 题全对可以选 🎲+1 或 💰+500。", data:1},
  work:    {e:"🏪", n:"打工圈", d:"停在一个国家时可以去打工：选一份当地的工作，回答 3 道店员场景对话题。报酬拿时薪（每个国家不一样），3 题全对也可以改拿 🎲+1。", need:"WORK"},
  park:    {e:"🎢", n:"游乐场圈", d:"停在一个国家时寻找当地的乐园，先找迪士尼！答对「在哪个国家」就算找到。找齐全世界 7 座迪士尼奖励 💰3000 + 🎲2。", need:"PARK"},
  movie:   {e:"🎬", n:"电影圈", d:"停在一个国家时，回答当地有名电影的题（年份、导演、获奖）。每答对一题 +300，3 题全对可以选 🎲+1 或 💰+500。", data:1},
  animal:  {e:"🐼", n:"动物圈", d:"停在一个国家时，回答当地动物的题（习性、是不是濒危）。每答对一题 +300，3 题全对可以选 🎲+1 或 💰+500。", data:1},
  star:    {e:"⭐", n:"追星圈", d:"停在一个国家时，回答当地有名的歌手、运动员的题。每答对一题 +300，3 题全对可以选 🎲+1 或 💰+500。", data:1}
};
var CR = {
  A:{n:"收入减半", d:"别人停在你的首都，只付一半过路费"},
  B:{n:"地价下跌", d:"对方可以用净资产的 72% 收购你的首都（平时是 120%）"},
  C:{n:"物价上涨", d:"你买新首都要多付 20%"}
};
var TREAS = [["金貨","きんか","金币","gold coins",800],["銀","ぎん","银子","silver",1200],["金","きん","金子","gold",2000],["ダイヤモンド","","钻石","diamonds",3000]];
var JOBE = {shop:"🏪", hotel:"🏨", food:"🍽️"};

var noEv = false, trOn = false;

// ===== 小工具 =====
function A(){ var m = window.MONO; return (m && m.ready && m.ready()) ? m : null; }
function MW(){ return window.MW || {}; }
function $(id){ return document.getElementById(id); }
function shuf(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function rpick(a){ return a[Math.floor(Math.random() * a.length)]; }
function sp(s){ return String(s || "").split("|"); }
function H(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return "&#" + c.charCodeAt(0) + ";"; }); }
function money(x){ return A().money(x); }
function save(){ A().save(); }
function on(){ return H(A().nameOf(A().oid())); }
function cIdx(id){ var C = A().C; for (var i = 0; i < C.length; i++) if (C[i].id === id) return i; return -1; }
function cid(i){ var a = A(), b = a.B[i]; return (b && (b.t === "cap" || b.t === "city")) ? a.C[b.c].id : null; }
function tot(P){ return (P.laps || 0) * A().N + (P.pos || 0); }
function lappedBy(P, Q){ return !!(P && Q && tot(Q) - tot(P) >= A().N); }   // P 被 Q 套圈
function curLR(P){ return (P && P.lr && P.lr.lap === P.laps && THEMES[P.lr.k]) ? P.lr : null; }
function th(P){ var lr = curLR(P); return lr ? THEMES[lr.k].e + " " + THEMES[lr.k].n : "—"; }
function news(s){ var M = A().me(); M.news = (M.news || []).concat([s]); A().log(s.replace(/<[^>]+>/g, "")); A().toast(s.replace(/<[^>]+>/g, "")); }
function touch(){ try { if (typeof today === "function") A().me().lastAct = today(); } catch(e){} }

// 题库：tour/food/study 在 MW.T 里；park 从 MW.PARK 转换
function poolOf(kind){
  if (kind === "park") {
    var P = MW().PARK || {}, o = {};
    Object.keys(P).forEach(function(k){ o[k] = P[k].map(function(p){ return [p[0], p[3]]; }); });
    return o;
  }
  return ((MW().T || {})[kind]) || {};
}
function items(kind, id){ return poolOf(kind)[id] || []; }
function hasData(k){ return Object.keys(poolOf(k)).length > 0; }
function avail(){
  return Object.keys(THEMES).filter(function(k){
    var t = THEMES[k];
    if (t.soon) return false;
    if (t.data) return hasData(k);
    if (t.need) return !!MW()[t.need];
    return true;
  });
}

// 国家、地区、地名
function cn(id){ var x = sp((MW().CN || {})[id]); return {ja:x[0] || id, k:x[1] || x[0] || id, en:x[2] || id, r:x[3] || ""}; }
function reg(code){ var x = sp((MW().REG || {})[code]); return {ja:x[0] || "", k:x[1] || x[0] || "", zh:x[2] || "", en:x[3] || ""}; }
function place(i){
  var a = A(), b = a.B[i]; if (!b || b.t === "sp") return null;
  var c = a.C[b.c], arr = (MW().JN || {})[c.id]; if (!arr) return null;
  var x = sp(arr[b.t === "cap" ? 0 : b.j + 1]);
  return {ja:x[0], k:x[1] || x[0], en:x[2] || x[0], zh:b.t === "cap" ? c.cap.n : c.cs[b.j].n, id:c.id};
}
function near(a, b){
  if (cn(a).r === cn(b).r) return true;
  var N = MW().NEAR || {};
  return (N[a] || "").split(",").indexOf(b) >= 0 || (N[b] || "").split(",").indexOf(a) >= 0;
}

// ===== 读音、翻译 =====
function KK(){ return "jp-mono-kana-" + A().pid(); }
function kanaOn(){ var v = null; try { v = localStorage.getItem(KK()); } catch(e){} return v === null ? A().pidx(A().pid()) === 0 : v === "1"; }
function boxCls(){ return (trOn ? "tr-on " : "") + (kanaOn() ? "kana-on" : ""); }
(function(){
  var css = document.createElement("style");
  css.textContent =
    "#mm-box .mm-kana{display:none;font-size:13px;color:#8a8a8a}" +
    "#mm-box.kana-on .mm-kana{display:block}" +
    "#mm-box .mm-tr{display:none;font-size:13px;color:#666;margin-top:2px}" +
    "#mm-box.tr-on .mm-tr{display:block}" +
    "#mm-box .mm-ja{display:block}" +
    "#mm-box .mm-o{display:block;width:100%;text-align:left}";
  document.head.appendChild(css);
})();
document.addEventListener("click", function(e){
  var t = e.target.closest && e.target.closest("[data-mmtr],[data-mmkana],[data-mmsay]");
  if (!t || !A()) return;
  e.preventDefault(); e.stopPropagation();
  var box = $("mm-box");
  if (t.hasAttribute("data-mmtr")) { trOn = !trOn; if (box) box.classList.toggle("tr-on", trOn); }
  else if (t.hasAttribute("data-mmkana")) {
    var v = !kanaOn(); try { localStorage.setItem(KK(), v ? "1" : "0"); } catch(x){}
    if (box) box.classList.toggle("kana-on", v);
  } else if (typeof speak === "function") speak(t.getAttribute("data-mmsay"));
}, true);

function tools(){ return '<div class="btns" style="margin:4px 0"><button class="mini" data-mmtr>🈯 翻译</button> <button class="mini" data-mmkana>あ 读音</button></div>'; }
function qBlock(q){
  return '<div class="mm-ja" style="font-size:19px;margin-top:6px">' + H(q[0]) + ' <button class="mini" data-mmsay="' + H(q[0]) + '">🔊</button></div>' +
    (q[1] && q[1] !== q[0] ? '<div class="mm-kana">' + H(q[1]) + '</div>' : '') +
    '<div class="mm-tr">🇨🇳 ' + H(q[2]) + '<br>🇬🇧 ' + H(q[3]) + '</div>';
}
function oHtml(o){
  var tr = [];
  if (o.zh && o.zh !== o.ja) tr.push(H(o.zh));
  if (o.en && o.en !== o.ja) tr.push(H(o.en));
  return '<span class="mm-ja">' + H(o.ja) + '</span>' + (o.k && o.k !== o.ja ? '<span class="mm-kana">' + H(o.k) + '</span>' : '') +
    (tr.length ? '<span class="mm-tr">' + tr.join(" · ") + '</span>' : '');
}
function paint(inner){
  var e = $("mono-ev"); if (!e) return null;
  e.innerHTML = '<div class="box" id="mm-box" style="background:#fff;border:1px solid var(--line)">' + inner + '</div>';
  var b = $("mm-box"); b.className = "box " + boxCls();
  return e;
}

// ===== 出题 =====
var QT = {
  tour:["{C}にある観光スポットはどれですか。","{K}に ある かんこうスポットは どれですか。","下面哪个景点在{Z}？","Which of these sights is in {E}?"],
  food:["{C}の名物はどれですか。","{K}の めいぶつは どれですか。","下面哪个是{Z}的特色美食？","Which of these is a famous food from {E}?"],
  study:["{C}にある大学はどれですか。","{K}に ある だいがくは どれですか。","下面哪所大学在{Z}？","Which of these universities is in {E}?"],
   park:["{C}にあるテーマパークはどれですか。","{K}に ある テーマパークは どれですか。","下面哪个乐园在{Z}？","Which of these theme parks is in {E}?"],
  movie:["{C}で作られた映画はどれですか。","{K}で つくられた えいがは どれですか。","下面哪部电影来自{Z}？","Which of these films is from {E}?"],
  animal:["{C}にすんでいる動物はどれですか。","{K}に すんでいる どうぶつは どれですか。","下面哪种动物生活在{Z}？","Which of these animals lives in {E}?"],
  star:["{C}出身の有名人はどれですか。","{K}しゅっしんの ゆうめいじんは どれですか。","下面哪位名人来自{Z}？","Which of these famous people is from {E}?"]
};
function fill(t, id){ var c = cn(id), zh = A().C[cIdx(id)].n; return t.replace("{C}", c.ja).replace("{K}", c.k).replace("{Z}", zh).replace("{E}", c.en); }
function opt4(x){ return {ja:x[0], k:x[1] || "", zh:x[2] || "", en:x[3] || ""}; }
function itemQ(kind, id, it){
  var T = poolOf(kind), pool = [];
  Object.keys(T).forEach(function(k){ if (k !== id && !near(id, k)) T[k].forEach(function(x){ pool.push(sp(x[0])); }); });
  var right = sp(it[0]), seen = {}, ds = []; seen[right[0]] = 1;
  shuf(pool).forEach(function(x){ if (!seen[x[0]] && ds.length < 3) { seen[x[0]] = 1; ds.push(x); } });
  var d = sp(it[1]);
  return {q:QT[kind].map(function(t){ return fill(t, id); }), o:[right].concat(ds).map(opt4), a:0,
    x:[right[0] + "：" + d[0], right[2] + "：" + d[1], right[3] + ": " + d[2]]};
}
function placeQ(i){
  var p = place(i); if (!p) return null;
  var JN = MW().JN || {}, pool = [];
  Object.keys(JN).forEach(function(k){ if (k !== p.id) JN[k].forEach(function(s){ pool.push(sp(s)); }); });
  var seen = {}, ds = []; seen[p.ja] = 1;
  shuf(pool).forEach(function(x){ if (!seen[x[0]] && ds.length < 3) { seen[x[0]] = 1; ds.push(x); } });
  var mk = function(x){ return {ja:x[0], k:(x[1] && x[1] !== x[0]) ? x[1] : "", zh:"", en:""}; };
  return {big:'<div style="font-size:22px;margin:6px 0">📍 ' + H(p.zh) + ' <span class="muted">' + H(p.en) + '</span></div>',
    q:["この場所の日本語の名前はどれですか。","この ばしょの にほんごの なまえは どれですか。","这个地方用日语怎么说？","What is this place called in Japanese?"],
    o:[mk([p.ja, p.k])].concat(ds.map(mk)), a:0,
    x:[p.ja + (p.k !== p.ja ? "（" + p.k + "）" : ""), "「" + p.zh + "」的日语是「" + p.ja + "」", p.en + " is 「" + p.ja + "」 in Japanese."]};
}

// 三语题（日语优先）。end(答对数, 题数, 每题对错)
function triQuiz(title, qs, end){
  qs = qs.filter(function(q){ return q; });
  if (!qs.length) return end(0, 0, []);
  A().lock(true);
  var i = 0, ok = 0, res = [];
  (function nx(){
    if (i >= qs.length) return end(ok, qs.length, res);
    var q = qs[i], ord = shuf(q.o.map(function(_, k){ return k; }));
    var e = paint('<div class="qtop">' + H(title) + ' · 第 ' + (i + 1) + ' / ' + qs.length + ' 题</div>' + tools() + (q.big || '') + qBlock(q.q) +
      ord.map(function(k){ return '<button class="opt mm-o" data-k="' + k + '">' + oHtml(q.o[k]) + '</button>'; }).join("") + '<div id="mm-fb"></div>');
    if (!e) return;
    e.querySelectorAll(".mm-o").forEach(function(b){
      b.onclick = function(){
        if (b.disabled) return;
        var right = +b.dataset.k === q.a; if (right) ok++;
        res[i] = right;
        touch();
        e.querySelectorAll(".mm-o").forEach(function(x){ x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (!right) b.classList.add("wrong");
        $("mm-fb").innerHTML = (right ? '<div class="ok-h">✅ 正解！</div>' : '<div class="ng-h">❌ 正解は「' + H(q.o[q.a].ja) + '」</div>') +
          '<div class="note" style="line-height:1.8">🇯🇵 ' + H(q.x[0]) + '<br>🇨🇳 ' + H(q.x[1]) + '<br>🇬🇧 ' + H(q.x[2]) + '</div>' +
          '<div class="btns"><button class="btn main" id="mm-next">' + (i + 1 < qs.length ? '下一题' : '看结果') + '</button></div>';
        $("mm-next").onclick = function(){ i++; nx(); };
      };
    });
  })();
}
// 普通日语题（用大富翁原来的题库：单词、读音、助词、易混淆）
function cnQuiz(title, n, kind, end){
  A().lock(true);
  var i = 0, ok = 0;
  (function nx(){
    if (i >= n) return end(ok, n);
    var q = A().makeQ(kind || null);
    if (!q) return end(ok, i);
    var ord = shuf(q.o.map(function(_, k){ return k; }));
    var e = paint('<div class="qtop">' + H(title) + ' · 第 ' + (i + 1) + ' / ' + n + ' 题</div><div style="font-weight:bold;margin-top:6px">' + q.head + '</div>' +
      '<div style="font-size:22px;margin:8px 0">' + q.q + '</div>' +
      ord.map(function(k){ return '<button class="opt mm-o" data-k="' + k + '">' + q.o[k] + '</button>'; }).join("") + '<div id="mm-fb"></div>');
    if (!e) return;
    e.querySelectorAll(".mm-o").forEach(function(b){
      b.onclick = function(){
        if (b.disabled) return;
        var right = +b.dataset.k === q.a; if (right) ok++;
        touch();
        e.querySelectorAll(".mm-o").forEach(function(x){ x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (!right) b.classList.add("wrong");
        $("mm-fb").innerHTML = (right ? '<div class="ok-h">✅ 正确！</div>' : '<div class="ng-h">❌ 正确答案是「' + q.o[q.a] + '」</div>') +
          (q.ex ? '<div class="note">' + q.ex + '</div>' : '') +
          '<div class="btns"><button class="btn main" id="mm-next">' + (i + 1 < n ? '下一题' : '看结果') + '</button></div>';
        $("mm-next").onclick = function(){ i++; nx(); };
      };
    });
  })();
}
function reward(ok, n, title, next){
  var a = A(), M = a.me(), g = ok * PER_OK;
  if (g) M.cash += g;
  a.log(title + " 答对 " + ok + "/" + n + (g ? " +" + g : ""));
  var html = '<div class="qtop">' + H(title) + '</div><div style="font-size:18px">答对 <b>' + ok + ' / ' + n + '</b>' + (g ? '，奖励 <b>+' + money(g) + '</b>' : '，这次没有奖励') + '</div>';
  save();
  if (n >= 3 && ok === n) {
    a.burst();
    return a.ev(html + '<div class="cheer">🎉 全对！再选一个奖励：</div>', [
      {t:"🎲 骰子 +1", main:1, f:function(){ a.addDice(1, title + " 全对"); save(); next(); }},
      {t:"💰 金币 +" + ALL_OK, f:function(){ M.cash += ALL_OK; a.log(title + " 全对 +" + ALL_OK); save(); next(); }}]);
  }
  a.ev(html, [{t:"继续", main:1, f:next}]);
}

// ===== 每圈规则 =====
function ensure(){
  var a = A(), M = a.me();
  if (curLR(M)) return false;
  var av = avail(); if (!av.length) return false;
  var bag = (M.lrBag || []).filter(function(k){ return av.indexOf(k) >= 0; });
  if (!bag.length) {
    bag = shuf(av);
    if (M.lr && bag.length > 1 && bag[0] === M.lr.k) bag.push(bag.shift());   // 不连续两圈一样
  }
  var k = bag.shift(); M.lrBag = bag;
  M.lr = {lap:M.laps, k:k, seen:0, ev:0, done:{}};
  if (k === "treasure") {
    var here = cid(M.pos), ids = a.C.map(function(c){ return c.id; }).filter(function(id){ return id !== here && (MW().JN || {})[id]; });
    M.lr.tr = {c:rpick(ids), kind:Math.floor(Math.random() * TREAS.length), s:Math.floor(Math.random() * 3), h:0, f:0};
  }
  a.log("🎡 第 " + (M.laps + 1) + " 圈规则：" + THEMES[k].e + " " + THEMES[k].n);
  return true;
}

// ===== 套圈、经济危机 =====
function crisisCheck(){
  var a = A(), M = a.me(), O = a.other(); if (!O) return false;
  if (lappedBy(M, O)) {
    if (!M.crisis) {
      M.crisis = {k:rpick(["A", "B", "C"]), t:Date.now()};
      news("😱 你被 " + on() + " 套圈了！停在 " + on() + " 的首都要付双倍过路费，还陷入经济危机：" + CR[M.crisis.k].n + "（" + CR[M.crisis.k].d + "）。追到差距不到一圈就解除。");
      return true;
    }
  } else if (M.crisis) {
    delete M.crisis;
    news("🎉 你追上来了，差距不到一圈，经济危机解除！");
    return true;
  }
  return false;
}

// ===== 寻宝 =====
function hints(tr){
  var c = cn(tr.c), R = reg(c.r), JN = (MW().JN || {})[tr.c] || [], cap = sp(JN[0]), city = sp(JN[1 + (tr.s || 0)]);
  return [
    ["宝物は" + R.ja + "にある国にあります。", "たからものは " + R.k + "に ある くにに あります。", "宝物藏在" + R.zh + "的一个国家。", "The treasure is in a country in " + R.en + "."],
    ["その国には「" + city[0] + "」という町があります。", "その くにには「" + (city[1] || city[0]) + "」という まちが あります。", "那个国家有个地方，日语叫「" + city[0] + "」。", "That country has a place called 「" + city[0] + "」 in Japanese."],
    ["その国の首都は「" + cap[0] + "」です。", "その くにの しゅとは「" + (cap[1] || cap[0]) + "」です。", "那个国家的首都，日语叫「" + cap[0] + "」。", "Its capital is 「" + cap[0] + "」 in Japanese."],
    ["その国の名前は「" + c.ja + "」です。", "その くにの なまえは「" + c.k + "」です。", "那个国家的日语名字是「" + c.ja + "」。", "The country is 「" + c.ja + "」 in Japanese."]
  ];
}
function treasureHtml(tr){
  var k = TREAS[tr.kind], hs = hints(tr).slice(0, Math.max(1, tr.h || 0));
  return '<div class="task">💎 这一圈的宝物：<b>' + k[2] + '（' + k[0] + '）</b>，价值 💰' + money(k[4]) + '</div>' +
    '<div id="mm-box" class="' + boxCls() + '">' + tools() +
    hs.map(function(q, i){ return '<div style="margin-top:6px"><b>提示 ' + (i + 1) + '</b>' + qBlock(q) + '</div>'; }).join("") + '</div>';
}
function treasureWin(){
  var a = A(), M = a.me(), tr = M.lr.tr, k = TREAS[tr.kind], c = a.C[cIdx(tr.c)];
  tr.f = 1; M.cash += k[4]; a.burst();
  var s = '💎 挖到宝物了！' + k[0] + '（' + k[2] + '）就藏在 ' + c.f + ' ' + H(c.n) + '（' + H(cn(tr.c).ja) + '），💰 +' + money(k[4]) + '！';
  a.log(s.replace(/<[^>]+>/g, ""));
  return s;
}

// ===== 合作 =====
function coopActive(P){ var c = P && P.coop; return c && !((P.coopDone || {})[c.k]) && Date.now() - c.t < COOP_DAYS * DAY ? c : null; }
function canInvite(){ var M = A().me(), lr = curLR(M); return !!(lr && lr.k === "coop" && !coopActive(M) && !lr.sent); }
function coopPending(){
  var a = A(), M = a.me(), O = a.other(), c = O && O.coop;
  if (!c || (M.coopDone || {})[c.k] || (M.coopA && M.coopA.k === c.k)) return null;
  return Date.now() - c.t < COOP_DAYS * DAY ? c : null;
}
function daysLeft(c){ return Math.max(1, Math.ceil((c.t + COOP_DAYS * DAY - Date.now()) / DAY)); }
function pickStep(pass, cb){
  var a = A();
  if (!pass) return a.ev('<div class="hint">这次答对不到 2 题，你这边没有通过……合作会失败。</div>', [{t:"知道了", main:1, f:function(){ cb(null); }}]);
  a.ev('<div class="qtop">🤫 偷偷选一个奖励</div><div>对方看不到你选了什么。两个人选得一样就一起拿到；选得不一样，合作就谈崩了！</div>', [
    {t:"🎲 骰子 +1", main:1, f:function(){ cb("dice"); }},
    {t:"💰 金币 +" + COOP_COIN, f:function(){ cb("coin"); }}]);
}
function coopStart(after){
  var a = A(), M = a.me(), v = Math.random() < 0.5 ? 1 : 2;
  function done(){
    var lr = curLR(M); if (lr) lr.sent = 1;
    save();
    a.ev('<div class="qtop">🤝 合作邀请已发出</div><div>' + on() + ' 有 ' + COOP_DAYS + ' 天时间完成她的部分。' +
      (v === 1 ? '你选的奖励是保密的，两个人选得一样才算成功！' : '对方要回答单词那一半，两个人都答对，就随机一起得到 🎲 或 💰。') + '</div>',
      [{t:"继续", main:1, f:after}]);
  }
  if (v === 1) cnQuiz("🤝 合作挑战 · 你的部分", 3, null, function(ok){
    pickStep(ok >= 2, function(p){ M.coop = {k:Date.now(), t:Date.now(), v:1, ok:ok >= 2, pick:p}; done(); });
  });
  else cnQuiz("🤝 合作挑战 · 你负责助词", 1, "joshi", function(ok){
    M.coop = {k:Date.now(), t:Date.now(), v:2, ok:ok === 1}; done();
  });
}
function coopReply(){
  var a = A(), M = a.me(), c = coopPending(); if (!c) return;
  function fin(ok, p){ M.coopA = {k:c.k, ok:ok, pick:p, t:Date.now()}; save(); coopResolve(); save(); a.home(); }
  if (c.v === 1) cnQuiz("🤝 合作挑战 · 你的部分", 3, null, function(ok){ pickStep(ok >= 2, function(p){ fin(ok >= 2, p); }); });
  else cnQuiz("🤝 合作挑战 · 你负责单词", 1, "mean", function(ok){ fin(ok === 1, null); });
}
function coopResult(c, r){
  if (!c.ok || !r.ok) return {ok:false, why:"有人没答对，合作失败"};
  if (c.v === 1 && c.pick !== r.pick) return {ok:false, why:"两个人选的奖励不一样，合作谈崩了！"};
  return {ok:true, r:c.v === 1 ? c.pick : (Math.floor(c.k / 1000) % 2 ? "dice" : "coin")};
}
function coopApply(c, r){
  var a = A(), M = a.me(); M.coopDone = M.coopDone || {}; M.coopDone[c.k] = 1;
  var res = coopResult(c, r);
  if (!res.ok) return news("💔 " + res.why);
  if (res.r === "dice") a.addDice(1, "合作成功"); else M.cash += COOP_COIN;
  a.burst();
  news("🤝 合作成功！两人各得 " + (res.r === "dice" ? "🎲 +1" : "💰 +" + COOP_COIN));
}
function coopResolve(){
  var a = A(), M = a.me(), O = a.other(), ch = false; if (!O) return false;
  M.coopDone = M.coopDone || {};
  var c = M.coop;   // 我发起的
  if (c && !M.coopDone[c.k]) {
    if (O.coopA && O.coopA.k === c.k) { coopApply(c, O.coopA); ch = true; }
    else if (Date.now() - c.t >= COOP_DAYS * DAY) { M.coopDone[c.k] = 1; news("⌛ 合作邀请过了 " + COOP_DAYS + " 天没完成，合作失败"); ch = true; }
  }
  var oc = O.coop, r = M.coopA;   // 我回应的
  if (oc && r && r.k === oc.k && !M.coopDone[oc.k]) { coopApply(oc, r); ch = true; }
  return ch;
}

// ===== 🏪 打工 =====
function jobQ(x){ return {q:sp(x.q), o:x.o.map(function(s){ return opt4(sp(s)); }), a:0, x:sp(x.x)}; }
function stepWork(next, pos){
  var a = A(), M = a.me(), lr = M.lr, id = cid(pos), c = a.C[cIdx(id)], W = (MW().WORK || {})[id];
  lr.done = lr.done || {}; lr.done[id] = 1; save();
  var jobs = W.j.map(function(s){ var p = s.split(":"), n = sp(p[1]); return {t:p[0], ja:n[0], zh:n[1]}; });
  var html = '<div class="qtop">🏪 打工圈</div><div style="font-size:18px;margin:6px 0">' + c.f + ' ' + H(c.n) + '</div>' +
    '<div class="note">💴 ' + H(W.w) + '<div class="muted">工资是 2026 年的法定最低工资；人民币按 2026 年 11 月汇率换算，仅供参考</div></div>' +
    '<div>选一份工作，回答 3 道场景对话题。时薪：每答对一题 <b>+' + money(W.c) + '</b>；3 题全对也可以改拿 🎲+1。</div>';
  a.ev(html, jobs.map(function(j, i){
    return {t:JOBE[j.t] + " " + j.zh + "（" + j.ja + "）", main:i === 0, f:function(){ workQuiz(j, W, next); }};
  }).concat([{t:"不打工", f:next}]));
}
function workQuiz(j, W, next){
  var lv = A().pidx(A().pid()) === 0 ? "e" : "h";
  var bank = ((MW().JOBQ || {})[j.t] || {})[lv] || [];
  var qs = shuf(bank).slice(0, 3).map(jobQ);
  triQuiz(JOBE[j.t] + " " + j.zh + "打工", qs, function(ok, n){
    var a = A(), M = a.me(), g = ok * W.c;
    var html = '<div class="qtop">' + JOBE[j.t] + ' ' + H(j.zh) + '打工结束</div><div style="font-size:18px">答对 <b>' + ok + ' / ' + n + '</b></div>';
    if (!g) return a.ev(html + '<div class="hint">这次没拿到工资，下次加油！</div>', [{t:"继续", main:1, f:next}]);
    var btns = [{t:"💰 拿时薪 +" + money(g), main:1, f:function(){ M.cash += g; a.log("🏪 打工（" + j.zh + "）+" + g); save(); next(); }}];
    if (n >= 3 && ok === n) { a.burst(); btns.push({t:"🎲 改拿骰子 +1", f:function(){ a.addDice(1, "打工全对"); save(); next(); }}); }
    a.ev(html, btns);
  });
}

// ===== 🎢 游乐场 =====
function parksOf(id){ return ((MW().PARK || {})[id]) || []; }
function pkey(p){ return sp(p[0])[3]; }
function parkProg(M){
  var P = MW().PARK || {}, f = M.parks || {}, r = {d:0, dn:0, o:0, on:0, miss:[]};
  Object.keys(P).forEach(function(id){
    var lack = false;
    P[id].forEach(function(p){
      if (p[2]) { r.dn++; if (f[pkey(p)]) r.d++; else lack = true; }
      else { r.on++; if (f[pkey(p)]) r.o++; }
    });
    if (lack) { var i = cIdx(id); if (i >= 0) r.miss.push(A().C[i].n); }
  });
  return r;
}
function yearQ(p){
  var n = sp(p[0]), y = p[1], ys = [y];
  while (ys.length < 4) { var v = y + (Math.random() < 0.5 ? -1 : 1) * (2 + Math.floor(Math.random() * 14)); if (v <= 2026 && ys.indexOf(v) < 0) ys.push(v); }
  return {q:["「" + n[0] + "」は何年にできましたか。", "「" + (n[1] || n[0]) + "」は なんねんに できましたか。", "「" + n[2] + "」是哪一年开业的？", "In what year did " + n[3] + " open?"],
    o:ys.map(function(v){ return {ja:v + "年", k:"", zh:"", en:""}; }), a:0,
    x:[n[0] + "は" + y + "年にできました。", n[2] + "于" + y + "年开业。", n[3] + " opened in " + y + "."]};
}
function stepPark(next, pos){
  var a = A(), M = a.me(), lr = M.lr, id = cid(pos), c = a.C[cIdx(id)], f = M.parks = M.parks || {};
  lr.done = lr.done || {}; lr.done[id] = 1; save();
  var ps = parksOf(id);
  var p = ps.filter(function(x){ return x[2] && !f[pkey(x)]; })[0] || ps.filter(function(x){ return !x[2] && !f[pkey(x)]; })[0] || rpick(ps);
  var pr = parkProg(M);
  var list = ps.map(function(x){ var n = sp(x[0]); return (f[pkey(x)] ? '✅ ' : '❓ ') + (x[2] ? '🏰 ' : '🎢 ') + H(n[2]); }).join("<br>");
  a.ev('<div class="qtop">🎢 游乐场圈</div><div style="font-size:18px;margin:6px 0">' + c.f + ' ' + H(c.n) + '</div>' +
    '<div class="note">这里的乐园：<br>' + list + '</div>' +
    '<div class="muted">全世界进度：🏰 迪士尼 ' + pr.d + ' / ' + pr.dn + '　🎢 其他乐园 ' + pr.o + ' / ' + pr.on + '</div>' +
    '<div>回答 3 道题：在哪个国家、哪一年开业、地名日语。答对第 1 题就算找到这个乐园！</div>', [
    {t:"开始寻找", main:1, f:function(){
      var qs = [itemQ("park", id, [p[0], p[3]]), yearQ(p), placeQ(pos)];
      triQuiz("🎢 游乐场圈", qs, function(ok, n, res){
        var msg = "", nm = sp(p[0])[2];
        if (res[0] && !f[pkey(p)]) { f[pkey(p)] = 1; msg = (p[2] ? "🏰 找到迪士尼：" : "🎢 找到乐园：") + nm + "！"; }
        var pr2 = parkProg(M);
        if (pr2.dn && pr2.d >= pr2.dn && !M.parksBonus) {
          M.parksBonus = 1; M.cash += DISNEY_COIN; a.addDice(2, "找齐全世界的迪士尼");
          msg += " 🎉 全世界 " + pr2.dn + " 座迪士尼都找齐了！+" + DISNEY_COIN + " 和 🎲+2";
        }
        if (msg) { a.burst(); news(msg); }
        reward(ok, n, "🎢 游乐场圈", next);
      });
    }},
    {t:"跳过", f:next}]);
}

// ===== 随机事件 =====
var STORIES = ["🚢 坐错了船，船往反方向开了", "⚓ 去错了码头，只好坐船回去", "🚌 坐上了反方向的巴士"];
var EVENTS = {
  sale:{ok:function(){ return true; }, run:function(next){
    var M = A().me(); M.lr.sale = 1; save();
    A().ev('<div class="qtop">🎪 随机事件</div><div class="cheer">🏷️ 大促销！这一圈你下次买首都 <b>半价</b>！</div>', [{t:"太好了", main:1, f:next}]); }},
  grab:{ok:function(){ return true; }, run:function(next){
    var M = A().me(); M.lr.grab = 1; save();
    A().ev('<div class="qtop">🎪 随机事件</div><div class="cheer">⚔️ 得到抢地盘券！这一圈下次停在 ' + on() + ' 的首都，可以抢答一题：答对免付过路费，答错付双倍。</div>', [{t:"收下", main:1, f:next}]); }},
  name:{ok:function(pos){ return !!place(pos); }, run:function(next, pos){
    triQuiz("🗾 地名日语", [placeQ(pos)], function(ok){
      var M = A().me(); if (ok) M.cash += PER_OK; save();
      A().ev(ok ? '<div class="cheer">🗾 答对了，+' + PER_OK + '！</div>' : '<div class="hint">🗾 没答对，下次加油！</div>', [{t:"继续", main:1, f:next}]);
    }); }},
  steps:{ok:function(){ return true; }, run:function(next){
    A().ev('<div class="qtop">🎪 随机事件</div><div class="cheer">🎯 答题步数卡：答 6 道题，答对几题就再往前走几步（不用骰子）。</div>', [
      {t:"开始答题", main:1, f:function(){
        cnQuiz("🎯 答题步数卡", 6, null, function(ok){
          if (!ok) return A().ev('<div class="hint">一题都没答对，原地不动。</div>', [{t:"继续", main:1, f:next}]);
          A().ev('<div class="cheer">答对 ' + ok + ' 题，往前走 ' + ok + ' 步！</div>', [{t:"出发", main:1, f:function(){ noEv = true; A().walk(ok); }}]);
        }); }},
      {t:"不用了", f:next}]); }},
  back:{ok:function(pos){ return pos > 0; }, run:function(next, pos){
    var n = 1 + Math.floor(Math.random() * 3), np = Math.max(0, pos - n), st = rpick(STORIES);
    A().ev('<div class="qtop">🎪 随机事件</div><div class="diag">' + st + '，被拉回 ' + (pos - np) + ' 步！</div><div class="muted">只是往回走几格，不会退过起点，圈数不变。</div>', [
      {t:"好吧", main:1, f:function(){
        var M = A().me(); M.pos = np; A().renderStrip(); A().log(st + "，后退 " + (pos - np) + " 步"); save();
        noEv = true; A().land(false); }}]); }}
};

// ===== 落地时的流程：规则卡 → 随机事件 → 寻宝 → 主题 → 原来的落地 =====
function stepRule(next){
  var a = A(), M = a.me(), lr = M.lr, t = THEMES[lr.k];
  lr.seen = 1;
  var html = '<div class="qtop">🎡 新的一圈开始了</div><div style="font-size:20px;font-weight:bold;margin:6px 0">第 ' + (M.laps + 1) + ' 圈：' + t.e + ' ' + t.n + '</div><div>' + t.d + '</div>';
  var btns = [{t:"开始这一圈", main:1, f:next}];
  if (lr.k === "treasure" && lr.tr) { lr.tr.h = Math.max(lr.tr.h || 0, 1); html += treasureHtml(lr.tr); }
  if (lr.k === "park") {
    var pr = parkProg(M);
    html += '<div class="note">🏰 迪士尼 ' + pr.d + ' / ' + pr.dn + '　🎢 其他乐园 ' + pr.o + ' / ' + pr.on +
      (pr.miss.length ? '<br>还没找到迪士尼的国家：' + pr.miss.join("、") : '<br>迪士尼已经全部找齐，去找其他乐园吧！') + '</div>';
  }
  if (lr.k === "coop" && canInvite()) btns = [{t:"🤝 现在发起合作挑战", main:1, f:function(){ coopStart(next); }}, {t:"晚点再发起", f:next}];
  save(); a.ev(html, btns);
}
function stepEvent(next, pos){
  var M = A().me(); M.lr.ev = (M.lr.ev || 0) + 1; save();
  var ks = Object.keys(EVENTS).filter(function(k){ return EVENTS[k].ok(pos); });
  EVENTS[rpick(ks)].run(next, pos);
}
function stepTreasure(next, pos){
  var a = A(), tr = a.me().lr.tr;
  if (cid(pos) === tr.c) { var s = treasureWin(); save(); return a.ev('<div class="cheer" style="font-size:18px">' + s + '</div>', [{t:"太棒了", main:1, f:next}]); }
  if ((tr.h || 0) < 4) tr.h = (tr.h || 0) + 1;
  save();
  a.ev('<div class="qtop">💎 寻宝提示（' + tr.h + ' / 4）</div>' + treasureHtml(tr), [{t:"继续", main:1, f:next}]);
}
function stepTheme(next, pos){
  var a = A(), M = a.me(), lr = M.lr, id = cid(pos), t = THEMES[lr.k], c = a.C[cIdx(id)];
  lr.done = lr.done || {}; lr.done[id] = 1; save();
  a.ev('<div class="qtop">' + t.e + ' ' + t.n + '</div><div style="font-size:18px;margin:6px 0">' + c.f + ' ' + H(c.n) + '</div>' +
    '<div>回答 3 道题：每答对一题 +' + PER_OK + '，全对还能选 🎲+1 或 💰+' + ALL_OK + '。题目是日语，点「🈯 翻译」能看中文和英语。</div>', [
    {t:"开始答题", main:1, f:function(){
      var qs = shuf(items(lr.k, id)).slice(0, 2).map(function(it){ return itemQ(lr.k, id, it); });
      qs.push(placeQ(pos));
      triQuiz(t.e + " " + t.n, qs, function(ok, n){ reward(ok, n, t.e + " " + t.n, next); });
    }},
    {t:"跳过", f:next}]);
}
function landHook(pos, passed){
  var a = A(); if (!a) return false;
  ensure();
  var M = a.me(), lr = curLR(M); if (!lr) return false;
  var skipEv = noEv; noEv = false;
  var steps = [];
  if (!lr.seen) steps.push(stepRule);
  else if (!skipEv && (lr.ev || 0) < EV_MAX && Math.random() < EV_P) steps.push(stepEvent);
  if (lr.k === "treasure" && lr.tr && !lr.tr.f) steps.push(stepTreasure);
  var id = cid(pos), fresh = id && !(lr.done || {})[id];
  if (fresh) {
    if (THEMES[lr.k].data && items(lr.k, id).length) steps.push(stepTheme);
    else if (lr.k === "work" && (MW().WORK || {})[id]) steps.push(stepWork);
    else if (lr.k === "park" && parksOf(id).length) steps.push(stepPark);
  }
  if (!steps.length) return false;
  var i = 0;
  (function next(){ if (i >= steps.length) return a.cont(passed); steps[i++](next, pos, passed); })();
  return true;
}

// ===== 给 mono.js 的钩子 =====
window.MONO_X = {
  land: landHook,
  toll: function(ci){
    var a = A(), M = a.me(), O = a.other(), f = 1, n = [];
    var olr = curLR(O);
    if (olr && olr.k === "rent") { f *= 2; n.push("🔥 " + on() + " 在涨租投资圈，过路费 ×2"); }
    if (lappedBy(M, O)) { f *= 2; n.push("😱 你被套圈了，过路费 ×2"); }
    if (O && O.crisis && O.crisis.k === "A") { f *= 0.5; n.push("📉 " + on() + " 正在经济危机（收入减半），过路费 ×0.5"); }
    return {f:f, n:n.join("<br>")};
  },
  buy: function(){
    var M = A().me(), lr = curLR(M), f = 1, n = [];
    if (lr && lr.sale) { f *= 0.5; n.push("🏷️ 大促销：半价！"); }
    if (M.crisis && M.crisis.k === "C") { f *= 1.2; n.push("📉 经济危机（物价上涨）：多付 20%"); }
    return {f:f, n:n.join("<br>")};
  },
  bought: function(){ var lr = curLR(A().me()); if (lr && lr.sale) lr.sale = 0; },
  buyout: function(){ var O = A().other(); return {f:(O && O.crisis && O.crisis.k === "B") ? 0.6 : 1}; },
  invest: function(amt){ var lr = curLR(A().me()); return (lr && lr.k === "rent") ? Math.round(amt * 0.2) : 0; },
  grab: function(ci, base, hd, pay){
    var a = A(), lr = curLR(a.me()); if (!lr || !lr.grab) return false;
    lr.grab = 0; save();
    a.ev(hd + '<div class="task">⚔️ 你有抢地盘券！答对一题就免付过路费（本来要付 ' + money(base) + '），答错要付双倍。</div>', [
      {t:"⚔️ 抢答", main:1, f:function(){
        cnQuiz("⚔️ 抢地盘", 1, null, function(ok){
          pay(ok ? 0 : 2, ok ? '<div class="cheer">⚔️ 抢地盘成功，免付过路费！</div>' : '<div class="diag">⚔️ 抢地盘失败，付双倍过路费！</div>');
        }); }}]);
    return true;
  }
};

// ===== 大富翁顶部和首页卡片的显示 =====
function topHtml(){
  var a = A(), M = a.me(), O = a.other(), lr = curLR(M), s = "";
  s += '<div>🎡 你的第 ' + (M.laps + 1) + ' 圈：<b>' + th(M) + '</b>' + (O ? '　·　' + on() + ' 第 ' + (O.laps + 1) + ' 圈：<b>' + th(O) + '</b>' : '') + '</div>';
  if (lr) s += '<div class="muted">' + THEMES[lr.k].d + '</div>';
  var it = [];
  if (lr && lr.sale) it.push("🏷️ 促销券：下次买首都半价");
  if (lr && lr.grab) it.push("⚔️ 抢地盘券：下次停在 " + on() + " 的首都可以抢答");
  if (lr && lr.k === "treasure" && lr.tr) it.push(lr.tr.f ? "💎 这一圈的宝物已经挖到了" : "💎 寻宝中：已经有 " + (lr.tr.h || 0) + " / 4 条提示");
  if (lr && lr.k === "park") { var pr = parkProg(M); it.push("🏰 迪士尼 " + pr.d + " / " + pr.dn + "　🎢 其他乐园 " + pr.o + " / " + pr.on); }
  if (it.length) s += '<div>' + it.join("<br>") + '</div>';
  if (O && lappedBy(O, M)) s += '<div class="cheer">🏃 你套了 ' + on() + ' 一圈！' + on() + ' 停在你的首都要付双倍过路费' + (O.crisis ? '，而且正在经济危机：' + CR[O.crisis.k].d : '') + '。</div>';
  if (M.crisis) s += '<div class="hint">😱 你被套圈了！停在 ' + on() + ' 的首都付双倍过路费；经济危机：' + CR[M.crisis.k].d + '。追到差距不到一圈就解除。</div>';
  var mc = coopActive(M);
  if (mc && !(O && O.coopA && O.coopA.k === mc.k)) s += '<div class="muted">🤝 你的合作邀请在等 ' + on() + ' 回应（还剩 ' + daysLeft(mc) + ' 天）</div>';
  if (canInvite() && lr.seen) s += '<div class="btns"><button class="btn" id="mm-coop-new">🤝 发起合作挑战</button></div>';
  var pc = coopPending();
  if (pc) s += '<div class="task">🤝 ' + on() + ' 邀请你合作！在 ' + daysLeft(pc) + ' 天内完成你的部分。<div class="btns"><button class="btn main" id="mm-coop-go">参加合作</button></div></div>';
  return s;
}
function bindTop(el){
  var a = A();
  var b1 = el.querySelector("#mm-coop-new");
  if (b1) b1.onclick = function(){ if (a.busy()) return a.toast("先把这一步做完"); coopStart(a.home); };
  var b2 = el.querySelector("#mm-coop-go");
  if (b2) b2.onclick = function(){ if (a.busy()) return a.toast("先把这一步做完"); coopReply(); };
}
function cardHtml(){
  var a = A(), M = a.me(), s = "🎡 本圈：" + th(M);
  if (coopPending()) s += " · 🤝 有合作邀请";
  if (M.crisis) s += " · 📉 经济危机中";
  return s;
}
function inject(){
  var a = A(); if (!a) return;
  var top = $("mono-top");
  if (top) {
    var el = $("mm-top"), html = topHtml();
    if (!el) { el = document.createElement("div"); el.id = "mm-top"; el.className = "note"; el.style.marginTop = "6px"; top.appendChild(el); el._h = ""; }
    if (el._h !== html) { el._h = html; el.innerHTML = html; bindTop(el); }
  }
  var card = $("mono-card");
  if (card) {
    var c2 = $("mm-card"), ch = cardHtml();
    if (!c2) { c2 = document.createElement("div"); c2.id = "mm-card"; c2.className = "muted"; c2._h = ""; card.insertBefore(c2, card.querySelector(".btns")); }
    if (c2._h !== ch) { c2._h = ch; c2.textContent = ch; }
  }
}
var pend = false;
new MutationObserver(function(){
  if (pend) return; pend = true;
  requestAnimationFrame(function(){ pend = false; try { inject(); } catch(e){ console.error(e); } });
}).observe(document.body, {childList:true, subtree:true});

// ===== 主循环 =====
setInterval(function(){
  var a = A(); if (!a) return;
  try {
    var ch = false;
    if (ensure()) ch = true;
    if (crisisCheck()) ch = true;
    if (coopResolve()) ch = true;
    var M = a.me(), lr = curLR(M);
    // 坐飞机、机会卡直接到了宝物所在的国家，也算挖到
    if (lr && lr.k === "treasure" && lr.tr && !lr.tr.f && !a.busy() && cid(M.pos) === lr.tr.c) { news(treasureWin()); ch = true; }
    if (ch) { save(); a.refresh(); }
    inject();
  } catch(e){ console.error(e); }
}, 1000);

})();
