// mono-map.js — 大富翁世界地图：两个人的位置、走过的路线、谁领先
// 坐标都在 mono.js 里（城市、特殊格都有真实经纬度），这里只负责画
// 需要 mono.js 里的 window.MONO，以及 index.html 已加载的 d3、topojson
(function(){

// 棋盘国家 → world-atlas 里的国家编号（用来给国家上色）
var ISO = {JP:"392",KR:"410",CN:"156",ID:"360",AU:"036",IN:"356",SA:"682",TR:"792",RU:"643",DE:"276",
  NL:"528",CH:"756",FR:"250",UK:"826",ES:"724",IT:"380",BR:"076",MX:"484",US:"840",CA:"124",VN:"704",
  TH:"764",SG:"702",NZ:"554",AE:"784",EG:"818",KE:"404",ZA:"710",NG:"566",GR:"300",SE:"752",AR:"032",CL:"152"};
// 每个国家属于哪个大洲
var CONT = {JP:"亚洲",KR:"亚洲",CN:"亚洲",ID:"亚洲",AU:"大洋洲",IN:"亚洲",SA:"亚洲",TR:"亚洲",RU:"欧洲",
  DE:"欧洲",NL:"欧洲",CH:"欧洲",FR:"欧洲",UK:"欧洲",ES:"欧洲",IT:"欧洲",BR:"南美洲",MX:"北美洲",US:"北美洲",
  CA:"北美洲",VN:"亚洲",TH:"亚洲",SG:"亚洲",NZ:"大洋洲",AE:"亚洲",EG:"非洲",KE:"非洲",ZA:"非洲",NG:"非洲",
  GR:"欧洲",SE:"欧洲",AR:"南美洲",CL:"南美洲"};
// 地图上的文字：[名字, [经度, 纬度], 字号]
var SEAS = [
  ["太平洋", [-165, 8], 26],
  ["大西洋", [-52, 30], 15],
  ["大西洋", [-12, -20], 15],
  ["印度洋", [78, -22], 20],
  ["北冰洋", [120, 80], 13],
  ["南冰洋", [150, -63], 13],
  ["地中海", [18, 34.3], 9]
];
var LANDS = [
  ["亚洲", [95, 47]], ["欧洲", [40, 64]], ["非洲", [22, 3]], ["北美洲", [-105, 56]],
  ["南美洲", [-63, -12]], ["大洋洲", [133, -30]], ["南极洲", [150, -80]]
];
var CENTER = 150;   // 地图中心经度：150＝太平洋居中（中文地图常见），改成 0 就是欧洲居中
var HEX = ["#993556", "#185fa5"];   // yueyue 粉、姐姐蓝（和 PK 一样）
var world = null, loading = false, keys = {};


function st(){ return window.MONO ? window.MONO.st() : null; }
function col(id){ return HEX[PROFILES.findIndex(function(p){ return p.id === id; }) === 0 ? 0 : 1]; }
function h(s){ return typeof esc === "function" ? esc(String(s)) : String(s); }
function f1(v){ return v.toFixed(1); }

// 每一格的经纬度；万一某格没写坐标，就放在前后两格中间
function points(s){
  var pts = [], i;
  for (i = 0; i < s.N; i++) pts.push(s.ll(i));
  for (i = 0; i < s.N; i++) {
    if (pts[i]) continue;
    var p = i, n = i;
    do { p = (p - 1 + s.N) % s.N; } while (!s.ll(p) && p !== i);
    do { n = (n + 1) % s.N; } while (!s.ll(n) && n !== i);
    pts[i] = d3.geoInterpolate(s.ll(p), s.ll(n))(0.5);
  }
  return pts;
}
function where(s, pos){
  var b = s.B[pos];
  if (!b || b.t === "sp") return "";
  var c = s.C[b.c];
  return c && CONT[c.id] ? CONT[c.id] + " · " : "";
}

function loadWorld(){
  if (world || loading || !window.d3 || !window.topojson) return;
  loading = true;
  fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
    .then(function(r){ return r.json(); })
    .then(function(w){ world = topojson.feature(w, w.objects.countries); keys = {}; })
    .catch(function(e){ console.error(e); loading = false; });   // 失败了下次再试

}

// 赛跑条：谁领先
function race(s){
  var ids = [s.me, s.other], P = [s.M, s.O];
  var prog = P.map(function(x){ return x ? x.laps * s.N + x.pos : 0; });
  var mx = Math.max(prog[0], prog[1], 1);
  var rows = ids.map(function(id, k){
    var x = P[k];
    return '<div class="pkrow"><div class="pkname"><span><b style="color:' + col(id) + '">' + h(nameOf(id)) + '</b></span><span class="muted">' +
      (x ? '第 ' + (x.laps + 1) + ' 圈 · 📍' + where(s, x.pos) + h(s.tileName(x.pos)) + ' · 进度 ' + prog[k] + ' 格 · 🎲 ' + x.dice + ' 次' : '还没出发') + '</span></div>' +
      '<div class="pkbar"><div style="width:' + Math.round(prog[k] / mx * 100) + '%;background:' + col(id) + '"></div></div></div>';
  }).join("");
  var d = prog[0] - prog[1], msg;
  if (d === 0) msg = "🤝 并驾齐驱！";
  else {
    var lead = d > 0 ? s.me : s.other, gap = Math.abs(d);
    msg = "🏃 " + h(nameOf(lead)) + " 领先 " + gap + " 格（大约 " + Math.ceil(gap / 7) + " 次骰子）";
  }
  return rows + '<div class="pkmsg">' + msg + '</div>';
}

function svg(s){
  if (!window.d3) return '<div class="muted">地图加载中…</div>';
  var W = 960, H = 500;
  var proj = d3.geoNaturalEarth1().rotate([-CENTER, 0]).fitExtent([[4, 4], [W - 4, H - 4]], {type:"Sphere"});
  var path = d3.geoPath(proj), pts = points(s);
  function d(g){ return path(g) || ""; }
  function text(t, ll, size, color, extra){
    var p = proj(ll); if (!p) return "";
    return '<text x="' + f1(p[0]) + '" y="' + f1(p[1]) + '" text-anchor="middle" font-size="' + size + '" fill="' + color + '" pointer-events="none" ' + (extra || "") + '>' + t + '</text>';
  }


  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;margin-top:8px">';

  // 海洋（地球轮廓）+ 经纬网
  out += '<path d="' + d({type:"Sphere"}) + '" fill="#d6e8f5" stroke="#a9c4dc" stroke-width="1"/>';
  out += '<path d="' + d(d3.geoGraticule10()) + '" fill="none" stroke="#ffffff" stroke-width="0.6" opacity="0.8"/>';

  // 陆地：普通国家浅色，棋盘上的国家深一点，被买下的染主人颜色
  if (world) {
    var byIso = {};
    s.C.forEach(function(c, ci){ if (ISO[c.id]) byIso[ISO[c.id]] = ci; });
    world.features.forEach(function(f){
      var ci = byIso[f.id], dd = d(f);
      if (!dd) return;
      out += '<path d="' + dd + '" fill="' + (ci != null ? "#e3d9bf" : "#f4f1ea") + '" stroke="#b9b3a5" stroke-width="0.4"/>';
      var ow = ci != null ? s.owner(ci) : null;
      if (ow) out += '<path d="' + dd + '" fill="' + col(ow) + '" fill-opacity="0.3" stroke="none"/>';
    });
  }

  // 赤道
  out += '<path d="' + d({type:"LineString", coordinates:[[-180,0],[-90,0],[0,0],[90,0],[180,0]]}) + '" fill="none" stroke="#7fa7c9" stroke-width="0.9" stroke-dasharray="6 4"/>';
  out += text("赤道", [-120, 0], 10, "#5d87ad", 'dy="-4"');

  // 大洋、大洲名字
  SEAS.forEach(function(x){ out += text(x[0], x[1], x[2], "#4f7ca6", 'font-style="italic" letter-spacing="' + (x[2] > 14 ? 6 : 1) + '" opacity="0.85"'); });
  LANDS.forEach(function(x){ out += text(x[0], x[1], 15, "#8c8577", 'font-weight="bold" letter-spacing="3" opacity="0.6"'); });

  // 整条路线（灰虚线）
  var loop = {type:"LineString", coordinates:pts.concat([pts[0]])};
  out += '<path d="' + d(loop) + '" fill="none" stroke="#8a8a8a" stroke-width="1.2" stroke-dasharray="4 4"/>';
  // 已经绕完至少一圈：整条路线用淡色铺一遍

  var runs = [[s.other, s.O], [s.me, s.M]].filter(function(x){ return x[1]; });
  runs.forEach(function(x){
    if (x[1].laps > 0) out += '<path d="' + d(loop) + '" fill="none" stroke="' + col(x[0]) + '" stroke-width="2" opacity="0.25"/>';
  });
  // 这一圈走过的路：走得远的先画、画粗，走得近的细线叠在上面，两个人都看得见
  runs.filter(function(x){ return x[1].pos >= 1; })
    .sort(function(a, b){ return b[1].pos - a[1].pos; })
    .forEach(function(x, i){
      out += '<path d="' + d({type:"LineString", coordinates:pts.slice(0, x[1].pos + 1)}) + '" fill="none" stroke="' + col(x[0]) +
        '" stroke-width="' + (i === 0 ? 6 : 3) + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>';
    });

  // 首都圆点
  s.C.forEach(function(c, ci){
    var ow = s.owner(ci), p = proj(c.cap.ll);
    if (!p) return;
    out += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + (ow ? 6 : 3.5) + '" fill="' + (ow ? col(ow) : "#ffffff") + '" stroke="#444" stroke-width="1"><title>' +
      h(c.f + " " + c.cap.n + (ow ? "（" + nameOf(ow) + "）" : "（还没人买）")) + '</title></circle>';
  });

  // 特殊格：在真实地点画上它的图标（❓机会 🔮命运 🌳公园 🏫学校 ✈️机场 🏛️监狱 🚔警察局）
  s.B.forEach(function(b, i){
    if (b.t !== "sp" || b.k === "START") return;
    var p = proj(pts[i]); if (!p) return;
    out += '<g transform="translate(' + f1(p[0]) + ',' + f1(p[1]) + ')"><circle r="8" fill="#fff8e1" stroke="#c9a227" stroke-width="1"/>' +
      '<text y="3.5" text-anchor="middle" font-size="10">' + s.sp[b.k].e + '</text><title>' + h(s.tileName(i)) + '</title></g>';
  });

  // 起点
  var sp = proj(s.ll(0));
  out += '<text x="' + f1(sp[0] + 8) + '" y="' + f1(sp[1] - 8) + '" font-size="18">🏁</text>';


  // 两个人：圆点 + 旁边写所在地
  var same = s.O && s.M.pos === s.O.pos;
  [[s.other, s.O, same ? 9 : 0, "start"], [s.me, s.M, same ? -9 : 0, "end"]].forEach(function(x){
    var P = x[1]; if (!P) return;
    var p = proj(pts[P.pos]); if (!p) return;
    var cx = p[0] + x[2], cy = p[1] - 16, c = col(x[0]);
    var lx = x[3] === "start" ? cx + 17 : cx - 17;
    out += '<line x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(cx) + '" y2="' + f1(cy) + '" stroke="' + c + '" stroke-width="2"/>' +
      '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="13" fill="' + c + '" stroke="#fff" stroke-width="2.5"/>' +
      '<text x="' + f1(cx) + '" y="' + f1(cy + 5) + '" text-anchor="middle" font-size="14" fill="#fff" font-weight="bold">' + h(nameOf(x[0]).slice(0, 1)) + '</text>' +
      '<text x="' + f1(lx) + '" y="' + f1(cy + 5) + '" text-anchor="' + x[3] + '" font-size="14" font-weight="bold" fill="' + c +
      '" stroke="#fff" stroke-width="3.5" paint-order="stroke">' + h(s.tileName(P.pos)) + '</text>';
  });
  return out + '</svg>';
}

function keyOf(s){
  var own = s.C.map(function(_, ci){ return s.owner(ci) || "-"; }).join(",");
  return [s.M.pos, s.M.laps, s.M.dice, s.O ? s.O.pos : "", s.O ? s.O.laps : "", s.O ? s.O.dice : "", own, !!world, s.me].join("|");
}
function paint(el, s, title){
  var k = keyOf(s);
  if (keys[el.id] === k && el.innerHTML) return;
  keys[el.id] = k;
  el.innerHTML = (title ? '<h3 style="margin-top:0">🗺️ 环游世界大富翁</h3>' : '') + race(s) + svg(s) +
    '<div class="muted" style="margin-top:6px">粗线＝这一圈走过的路，淡色线＝已经绕完的圈，灰虚线＝整条路线；' +
    '深色国家＝棋盘上的国家，染色＝已被买下（颜色＝主人）；黄圈图标＝机会、命运、机场、监狱等所在的真实地点；🏁＝起点（东京出发）。</div>';
}

setInterval(function(){
  var s = st(); if (!s) return;
  loadWorld();

  var card = document.getElementById("mono-card");
  if (card) {
    var m = document.getElementById("mono-map");
    if (!m) { m = document.createElement("div"); m.id = "mono-map"; m.className = "card"; }
    if (m.previousElementSibling !== card) card.parentNode.insertBefore(m, card.nextSibling);
    m.classList.remove("hidden");
    if (m.style.display === "none") m.style.display = "";
    paint(m, s, true);
  }
  var strip = document.getElementById("mono-strip");
  if (strip) {
    var m2 = document.getElementById("mono-map2");
    if (!m2) { m2 = document.createElement("div"); m2.id = "mono-map2"; strip.parentNode.insertBefore(m2, strip.nextSibling); }
    paint(m2, s, false);
  }
}, 1500);

})();
