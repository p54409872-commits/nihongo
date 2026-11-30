// mono-map.js — 大富翁世界地图 + 局部放大（可折叠）：两个人的位置、走过的路线、谁领先
// 坐标都在 mono.js 里（城市、特殊格都有真实经纬度），这里只负责画
// 需要 mono.js 里的 window.MONO，以及 index.html 已加载的 d3、topojson
(function(){

// 棋盘国家 → world-atlas 里的国家编号（用来给国家上色、写中文国名）
var ISO = {JP:"392",KR:"410",CN:"156",ID:"360",AU:"036",IN:"356",SA:"682",TR:"792",RU:"643",DE:"276",
  NL:"528",CH:"756",FR:"250",UK:"826",ES:"724",IT:"380",BR:"076",MX:"484",US:"840",CA:"124",VN:"704",
  TH:"764",SG:"702",NZ:"554",AE:"784",EG:"818",KE:"404",ZA:"710",NG:"566",GR:"300",SE:"752",AR:"032",CL:"152"};
// 每个国家属于哪个大洲
var CONT = {JP:"亚洲",KR:"亚洲",CN:"亚洲",ID:"亚洲",AU:"大洋洲",IN:"亚洲",SA:"亚洲",TR:"亚洲",RU:"欧洲",
  DE:"欧洲",NL:"欧洲",CH:"欧洲",FR:"欧洲",UK:"欧洲",ES:"欧洲",IT:"欧洲",BR:"南美洲",MX:"北美洲",US:"北美洲",
  CA:"北美洲",VN:"亚洲",TH:"亚洲",SG:"亚洲",NZ:"大洋洲",AE:"亚洲",EG:"非洲",KE:"非洲",ZA:"非洲",NG:"非洲",
  GR:"欧洲",SE:"欧洲",AR:"南美洲",CL:"南美洲"};
// 棋盘以外、放大图里会看到的邻国（地图数据里的英文名 → 中文）
var ZH = {
  "North Korea":"朝鲜","Mongolia":"蒙古","Myanmar":"缅甸","Laos":"老挝","Cambodia":"柬埔寨","Malaysia":"马来西亚",
  "Philippines":"菲律宾","Brunei":"文莱","Timor-Leste":"东帝汶","Papua New Guinea":"巴布亚新几内亚","Nepal":"尼泊尔",
  "Bhutan":"不丹","Bangladesh":"孟加拉国","Sri Lanka":"斯里兰卡","Pakistan":"巴基斯坦","Afghanistan":"阿富汗",
  "Iran":"伊朗","Iraq":"伊拉克","Kuwait":"科威特","Qatar":"卡塔尔","Oman":"阿曼","Yemen":"也门","Jordan":"约旦",
  "Israel":"以色列","Lebanon":"黎巴嫩","Syria":"叙利亚","Cyprus":"塞浦路斯","Georgia":"格鲁吉亚","Armenia":"亚美尼亚",
  "Azerbaijan":"阿塞拜疆","Kazakhstan":"哈萨克斯坦","Uzbekistan":"乌兹别克斯坦","Turkmenistan":"土库曼斯坦",
  "Kyrgyzstan":"吉尔吉斯斯坦","Tajikistan":"塔吉克斯坦",
  "Ukraine":"乌克兰","Belarus":"白俄罗斯","Poland":"波兰","Lithuania":"立陶宛","Latvia":"拉脱维亚","Estonia":"爱沙尼亚",
  "Finland":"芬兰","Norway":"挪威","Denmark":"丹麦","Iceland":"冰岛","Ireland":"爱尔兰","Belgium":"比利时",
  "Luxembourg":"卢森堡","Austria":"奥地利","Czechia":"捷克","Slovakia":"斯洛伐克","Hungary":"匈牙利","Slovenia":"斯洛文尼亚",
  "Croatia":"克罗地亚","Bosnia and Herz.":"波黑","Serbia":"塞尔维亚","Montenegro":"黑山","Albania":"阿尔巴尼亚",
  "Macedonia":"北马其顿","North Macedonia":"北马其顿","Bulgaria":"保加利亚","Romania":"罗马尼亚","Moldova":"摩尔多瓦",
  "Portugal":"葡萄牙","Greenland":"格陵兰",
  "Morocco":"摩洛哥","Algeria":"阿尔及利亚","Tunisia":"突尼斯","Libya":"利比亚","Sudan":"苏丹","S. Sudan":"南苏丹",
  "Ethiopia":"埃塞俄比亚","Eritrea":"厄立特里亚","Djibouti":"吉布提","Somalia":"索马里","Uganda":"乌干达","Rwanda":"卢旺达",
  "Burundi":"布隆迪","Tanzania":"坦桑尼亚","Mozambique":"莫桑比克","Malawi":"马拉维","Zambia":"赞比亚","Zimbabwe":"津巴布韦",

  "Botswana":"博茨瓦纳","Namibia":"纳米比亚","Angola":"安哥拉","Lesotho":"莱索托","eSwatini":"斯威士兰","Madagascar":"马达加斯加",
  "Dem. Rep. Congo":"刚果（金）","Congo":"刚果（布）","Gabon":"加蓬","Cameroon":"喀麦隆","Central African Rep.":"中非",
  "Chad":"乍得","Niger":"尼日尔","Mali":"马里","Mauritania":"毛里塔尼亚","Senegal":"塞内加尔","Guinea":"几内亚",
  "Sierra Leone":"塞拉利昂","Liberia":"利比里亚","Côte d'Ivoire":"科特迪瓦","Ghana":"加纳","Togo":"多哥","Benin":"贝宁",
  "Burkina Faso":"布基纳法索","Eq. Guinea":"赤道几内亚",
  "Guatemala":"危地马拉","Belize":"伯利兹","Honduras":"洪都拉斯","El Salvador":"萨尔瓦多","Nicaragua":"尼加拉瓜",
  "Costa Rica":"哥斯达黎加","Panama":"巴拿马","Cuba":"古巴","Jamaica":"牙买加","Haiti":"海地","Dominican Rep.":"多米尼加",
  "Bahamas":"巴哈马","Colombia":"哥伦比亚","Venezuela":"委内瑞拉","Guyana":"圭亚那","Suriname":"苏里南","Ecuador":"厄瓜多尔",
  "Peru":"秘鲁","Bolivia":"玻利维亚","Paraguay":"巴拉圭","Uruguay":"乌拉圭",
  "Fiji":"斐济","Vanuatu":"瓦努阿图","New Caledonia":"新喀里多尼亚","Solomon Is.":"所罗门群岛"
};
// 世界地图上的大洋：[名字, [经度, 纬度], 字号]
var SEAS = [
  ["太平洋", [-165, 8], 26], ["太平洋", [-125, -32], 18],
  ["大西洋", [-52, 30], 15], ["大西洋", [-12, -20], 15],
  ["印度洋", [78, -22], 20], ["北冰洋", [120, 80], 13], ["南冰洋", [150, -63], 13]
];
// 大洲
var LANDS = [
  ["亚洲", [95, 47]], ["欧洲", [40, 64]], ["非洲", [22, 3]], ["北美洲", [-105, 56]],
  ["南美洲", [-63, -12]], ["大洋洲", [133, -30]], ["南极洲", [150, -80]]
];
// 放大图里的大洋（多放几个点，放大到哪里都能看到附近的大洋名）
var OCEAN_PTS = [
  ["太平洋",[150,30]],["太平洋",[-170,20]],["太平洋",[-130,0]],["太平洋",[175,-30]],["太平洋",[-100,-30]],["太平洋",[140,8]],
  ["大西洋",[-40,35]],["大西洋",[-28,5]],["大西洋",[-15,-30]],["大西洋",[-60,30]],["大西洋",[-25,55]],
  ["印度洋",[70,-10]],["印度洋",[95,-25]],["印度洋",[60,-35]],
  ["北冰洋",[0,80]],["北冰洋",[100,78]],["南冰洋",[60,-60]],["南冰洋",[-60,-62]]
];
// 放大图里的海、湾、海峡
var SMALL_SEAS = [
  ["日本海",[134,40]],["东海",[125,29]],["南海",[114,14]],["菲律宾海",[132,18]],["鄂霍次克海",[150,53]],["白令海",[-178,58]],

  ["爪哇海",[111,-5]],["珊瑚海",[155,-17]],["塔斯曼海",[160,-38]],["孟加拉湾",[89,15]],["阿拉伯海",[63,14]],
  ["红海",[38,20]],["波斯湾",[51,27.5]],["地中海",[18,35]],["亚得里亚海",[15.5,43]],["黑海",[34.5,43.3]],["里海",[51,41.5]],
  ["北海",[3,56]],["波罗的海",[19,57.5]],["比斯开湾",[-5,45.5]],["几内亚湾",[3,2]],["莫桑比克海峡",[41,-18]],
  ["加勒比海",[-75,15]],["墨西哥湾",[-90,25]],["哈德逊湾",[-85,59]]
];
var CENTER = 150;   // 世界地图中心经度：150＝太平洋居中（中文地图常见），改成 0 就是欧洲居中
var HEX = ["#993556", "#185fa5"];   // yueyue 粉、姐姐蓝（和 PK 一样）
var GRAY_OCEAN = "#a3a3a3", GRAY_LAND = "#b3b3b3", GRAY_COUNTRY = "#949494", GRAY_CITY = "#555";
var ZR_LEVELS = [["近", 7], ["中", 16], ["远", 32]];   // 放大图半径（度）
var ZW = null, ZR = 16;                               // 放大图看谁、多远
var ZOPEN = false;                                    // 放大图展开没有（记在这台设备上，默认收起）
try { ZOPEN = localStorage.getItem("jp-mono-zoom") === "1"; } catch(e){}
var world = null, loading = false, keys = {}, CENT = {};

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
// 格子的短名字（放大图标注用，不带表情）
function tileShort(s, i){
  var b = s.B[i];
  if (b.t === "cap") return s.C[b.c].cap.n;
  if (b.t === "city") return s.C[b.c].cs[b.j].n;
  if (b.k === "START") return "起点";
  var sp = s.spot(i);
  return sp ? sp.n : s.sp[b.k].n;
}
// 国家标注位置：取面积最大那一块的中心（避免法国被海外领土拉到大西洋里）
function centroidOf(f){
  var key = f.id || (f.properties && f.properties.name);
  if (key && CENT[key]) return CENT[key];
  var g = f.geometry, best = g, ba = -1;
  if (g && g.type === "MultiPolygon") {
    g.coordinates.forEach(function(poly){
      var gg = {type:"Polygon", coordinates:poly}, a = d3.geoArea(gg);
      if (a > ba) { ba = a; best = gg; }
    });
  }
  var c = d3.geoCentroid(best);
  if (key) CENT[key] = c;
  return c;
}
// 放大图看谁
function zoomTarget(s, pts){

  var who = (ZW === s.other && s.O) ? s.other : s.me;
  var P = who === s.me ? s.M : s.O;
  return {who:who, P:P, c:pts[P.pos]};
}

function loadWorld(){
  if (world || loading || !window.d3 || !window.topojson) return;
  loading = true;
  fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
    .then(function(r){ return r.json(); })
    .then(function(w){ world = topojson.feature(w, w.objects.countries); keys = {}; tick(); })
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

// 路线：灰虚线（整条）+ 淡色（绕完的圈）+ 粗线（这一圈走过的路，走得远的先画、画粗）
function routeSvg(s, pts, d, wBig, wSmall){
  var out = "", loop = {type:"LineString", coordinates:pts.concat([pts[0]])};
  out += '<path d="' + d(loop) + '" fill="none" stroke="#8a8a8a" stroke-width="1.2" stroke-dasharray="4 4"/>';
  var runs = [[s.other, s.O], [s.me, s.M]].filter(function(x){ return x[1]; });
  runs.forEach(function(x){
    if (x[1].laps > 0) out += '<path d="' + d(loop) + '" fill="none" stroke="' + col(x[0]) + '" stroke-width="2" opacity="0.25"/>';
  });
  runs.filter(function(x){ return x[1].pos >= 1; })
    .sort(function(a, b){ return b[1].pos - a[1].pos; })
    .forEach(function(x, i){
      out += '<path d="' + d({type:"LineString", coordinates:pts.slice(0, x[1].pos + 1)}) + '" fill="none" stroke="' + col(x[0]) +
        '" stroke-width="' + (i === 0 ? wBig : wSmall) + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>';
    });
  return out;
}
// 两个人的圆点（withLabel：旁边写所在地）
function playersSvg(s, pts, proj, withLabel){
  var out = "", same = s.O && s.M.pos === s.O.pos;
  [[s.other, s.O, same ? 9 : 0, "start"], [s.me, s.M, same ? -9 : 0, "end"]].forEach(function(x){
    var P = x[1]; if (!P) return;
    var p = proj(pts[P.pos]); if (!p) return;
    var cx = p[0] + x[2], cy = p[1] - 16, c = col(x[0]);
    out += '<line x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(cx) + '" y2="' + f1(cy) + '" stroke="' + c + '" stroke-width="2"/>' +
      '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="13" fill="' + c + '" stroke="#fff" stroke-width="2.5"/>' +
      '<text x="' + f1(cx) + '" y="' + f1(cy + 5) + '" text-anchor="middle" font-size="14" fill="#fff" font-weight="bold">' + h(nameOf(x[0]).slice(0, 1)) + '</text>';
    if (withLabel) {
      var lx = x[3] === "start" ? cx + 17 : cx - 17;
      out += '<text x="' + f1(lx) + '" y="' + f1(cy + 5) + '" text-anchor="' + x[3] + '" font-size="14" font-weight="bold" fill="' + c +
        '" stroke="#fff" stroke-width="3.5" paint-order="stroke">' + h(s.tileName(P.pos)) + '</text>';

    }
  });
  return out;
}

// ===== 世界地图 =====
function worldSvg(s, pts, z){
  var W = 960, H = 500;
  var proj = d3.geoNaturalEarth1().rotate([-CENTER, 0]).fitExtent([[4, 4], [W - 4, H - 4]], {type:"Sphere"});
  var path = d3.geoPath(proj);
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

  out += '<path d="' + d({type:"LineString", coordinates:[[-180,0],[-90,0],[0,0],[90,0],[180,0]]}) + '" fill="none" stroke="#b8c9d8" stroke-width="0.9" stroke-dasharray="6 4"/>';
  out += text("赤道", [-120, 0], 10, GRAY_OCEAN, 'dy="-4"');
  // 大洋、大洲名字（浅灰）
  SEAS.forEach(function(x){ out += text(x[0], x[1], x[2], GRAY_OCEAN, 'font-style="italic" letter-spacing="' + (x[2] > 14 ? 6 : 2) + '"'); });
  LANDS.forEach(function(x){ out += text(x[0], x[1], 15, GRAY_LAND, 'font-weight="bold" letter-spacing="3"'); });
  // 路线
  out += routeSvg(s, pts, d, 6, 3);
  // 首都圆点
  s.C.forEach(function(c, ci){
    var ow = s.owner(ci), p = proj(c.cap.ll);
    if (!p) return;
    out += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + (ow ? 6 : 3.5) + '" fill="' + (ow ? col(ow) : "#ffffff") + '" stroke="#444" stroke-width="1"><title>' +
      h(c.f + " " + c.cap.n + (ow ? "（" + nameOf(ow) + "）" : "（还没人买）")) + '</title></circle>';
  });
  // 特殊格：在真实地点画上它的图标
  s.B.forEach(function(b, i){
    if (b.t !== "sp" || b.k === "START") return;
    var p = proj(pts[i]); if (!p) return;
    out += '<g transform="translate(' + f1(p[0]) + ',' + f1(p[1]) + ')"><circle r="8" fill="#fff8e1" stroke="#c9a227" stroke-width="1"/>' +
      '<text y="3.5" text-anchor="middle" font-size="10">' + s.sp[b.k].e + '</text><title>' + h(s.tileName(i)) + '</title></g>';
  });
  // 起点
  var sp = proj(s.ll(0));
  out += '<text x="' + f1(sp[0] + 8) + '" y="' + f1(sp[1] - 8) + '" font-size="18">🏁</text>';
  // 放大图展开时：画出放大的范围（虚线圈）
  if (ZOPEN) out += '<path d="' + d(d3.geoCircle().center(z.c).radius(ZR)()) + '" fill="none" stroke="#666" stroke-width="1.5" stroke-dasharray="5 4"/>';
  // 两个人
  out += playersSvg(s, pts, proj, true);
  return out + '</svg>';
}

// ===== 局部放大图 =====

function zoomSvg(s, pts, z){
  var W = 960, H = 440, R = ZR, c = z.c;
  var proj = d3.geoAzimuthalEqualArea().rotate([-c[0], -c[1]]).clipAngle(Math.min(90, R * 3))
    .fitExtent([[0, 0], [W, H]], d3.geoCircle().center(c).radius(R)());
  var path = d3.geoPath(proj);
  function d(g){ return path(g) || ""; }
  var lim = Math.min(Math.PI / 2, R * 2.6 * Math.PI / 180);
  function at(ll){
    if (!ll || d3.geoDistance(ll, c) > lim) return null;
    var p = proj(ll);
    return p && p[0] > 6 && p[0] < W - 6 && p[1] > 10 && p[1] < H - 6 ? p : null;
  }
  // 标注防重叠：先放重要的，放不下的就不写
  var boxes = [];
  function fits(x, y, txt, size, anchor){
    var w = String(txt).length * size * 0.95;
    var x1 = anchor === "middle" ? x - w / 2 : (anchor === "end" ? x - w : x), y1 = y - size, x2 = x1 + w, y2 = y + 4;
    for (var i = 0; i < boxes.length; i++) { var b = boxes[i]; if (x1 < b[2] && x2 > b[0] && y1 < b[3] && y2 > b[1]) return false; }
    boxes.push([x1, y1, x2, y2]);
    return true;
  }
  function label(x, y, txt, size, color, anchor, extra, halo){
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + size + '" fill="' + color + '"' +
      (halo ? ' stroke="#fff" stroke-width="3" paint-order="stroke"' : '') + ' pointer-events="none" ' + (extra || "") + '>' + h(txt) + '</text>';
  }

  // 底图
  var base = '<rect width="' + W + '" height="' + H + '" fill="#dcebf6"/>';
  base += '<path d="' + d(d3.geoGraticule().step([5, 5])()) + '" fill="none" stroke="#ffffff" stroke-width="0.6" opacity="0.7"/>';
  var countryLabels = [];
  if (world) {
    var byIso = {};

    s.C.forEach(function(cc, ci){ if (ISO[cc.id]) byIso[ISO[cc.id]] = ci; });
    world.features.forEach(function(f){
      var ci = byIso[f.id], dd = d(f);
      if (!dd) return;
      base += '<path d="' + dd + '" fill="' + (ci != null ? "#e3d9bf" : "#f4f1ea") + '" stroke="#b9b3a5" stroke-width="0.7"/>';
      var ow = ci != null ? s.owner(ci) : null;
      if (ow) base += '<path d="' + dd + '" fill="' + col(ow) + '" fill-opacity="0.25" stroke="none"/>';
      var nm = ci != null ? s.C[ci].n : ZH[f.properties && f.properties.name];
      if (nm) countryLabels.push([nm, centroidOf(f), ci != null]);
    });
  }

  // 前景标注：两个人所在格 → 首都 → 特殊格 → 普通城市
  var fg = "", dots = "";
  var order = [];
  [s.M, s.O].forEach(function(P){ if (P) order.push(P.pos); });
  s.B.forEach(function(b, i){ if (b.t === "cap") order.push(i); });
  s.B.forEach(function(b, i){ if (b.t === "sp") order.push(i); });
  s.B.forEach(function(b, i){ if (b.t === "city") order.push(i); });
  var done = {};
  order.forEach(function(i){
    if (done[i]) return; done[i] = 1;
    var b = s.B[i], p = at(pts[i]); if (!p) return;
    var isMe = s.M && s.M.pos === i, isOt = s.O && s.O.pos === i;
    if (b.t === "sp") {
      if (b.k === "START") dots += '<text x="' + f1(p[0] - 9) + '" y="' + f1(p[1] + 7) + '" font-size="18">🏁</text>';
      else dots += '<g transform="translate(' + f1(p[0]) + ',' + f1(p[1]) + ')"><circle r="10" fill="#fff8e1" stroke="#c9a227" stroke-width="1.2"/>' +
        '<text y="4.5" text-anchor="middle" font-size="12">' + s.sp[b.k].e + '</text></g>';
    } else if (b.t === "cap") {
      var ow = s.owner(b.c);
      dots += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + (ow ? 6.5 : 5) + '" fill="' + (ow ? col(ow) : "#fff") + '" stroke="#444" stroke-width="1.2"/>';
    } else {

      dots += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="3.2" fill="#8a8a8a" stroke="#fff" stroke-width="1"/>';
    }
    var txt = tileShort(s, i), size = b.t === "city" ? 13 : 14, lx = p[0] + (b.t === "sp" ? 13 : 9), ly = p[1] + 5;
    var who = isMe || isOt;
    if (who || fits(lx, ly, txt, size, "start")) {
      fg += label(lx, ly, txt, size, who ? (isMe ? col(s.me) : col(s.other)) : GRAY_CITY, "start",
        (b.t === "cap" || who) ? 'font-weight="bold"' : '', true);
    }
  });

  // 背景标注（浅灰）：国家 → 海 → 大洋 → 大洲，放不下的不写
  var bg = "";
  countryLabels.sort(function(a, b){ return (b[2] ? 1 : 0) - (a[2] ? 1 : 0); }).forEach(function(x){
    var p = at(x[1]); if (!p) return;
    if (fits(p[0], p[1], x[0], 14, "middle")) bg += label(p[0], p[1], x[0], 14, GRAY_COUNTRY, "middle", 'letter-spacing="1"', false);
  });
  SMALL_SEAS.forEach(function(x){
    var p = at(x[1]); if (!p) return;
    if (fits(p[0], p[1], x[0], 14, "middle")) bg += label(p[0], p[1], x[0], 14, GRAY_OCEAN, "middle", 'font-style="italic"', false);
  });
  OCEAN_PTS.forEach(function(x){
    var p = at(x[1]); if (!p) return;
    if (fits(p[0], p[1], x[0] + "  ", 22, "middle")) bg += label(p[0], p[1], x[0], 22, GRAY_OCEAN, "middle", 'font-style="italic" letter-spacing="6"', false);
  });
  LANDS.forEach(function(x){
    var p = at(x[1]); if (!p) return;
    if (fits(p[0], p[1], x[0] + " ", 20, "middle")) bg += label(p[0], p[1], x[0], 20, GRAY_LAND, "middle", 'font-weight="bold" letter-spacing="4"', false);
  });

  // 比例：画面上下大约多少公里
  var km = Math.round(R * 2 * 111 / 100) * 100;
  var scale = '<text x="12" y="' + (H - 12) + '" font-size="13" fill="#777" stroke="#fff" stroke-width="3" paint-order="stroke">画面上下约 ' + km.toLocaleString() + ' 公里</text>';


  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;margin-top:6px;border-radius:10px">' +
    base + bg + routeSvg(s, pts, d, 7, 4) + dots + fg + playersSvg(s, pts, function(ll){ return at(ll); }, false) + scale + '</svg>';
}

// 放大图的开关和按钮：收起时只有一行，展开后才有「看谁」「远近」和放大图
function zoomBar(s, z){
  if (!ZOPEN) {
    return '<div style="margin-top:10px"><button class="mini" data-mzt="1" style="margin-left:0">🔍 放大看所在位置 ▾</button></div>';
  }
  function btn(attr, val, txt, on){
    return '<button class="mini" ' + attr + '="' + h(val) + '" style="' + (on ? 'background:var(--accent-bg);border-color:var(--accent);font-weight:bold' : '') + '">' + h(txt) + '</button>';
  }
  var who = [[s.me, s.M], [s.other, s.O]].filter(function(x){ return x[1]; })
    .map(function(x){ return btn("data-mzw", x[0], nameOf(x[0]), z.who === x[0]); }).join("");
  var lv = ZR_LEVELS.map(function(x){ return btn("data-mzr", x[1], x[0], ZR === x[1]); }).join("");
  return '<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">' +
    '<button class="mini" data-mzt="1" style="margin-left:0">🔍 收起放大图 ▴</button>' +
    '<span class="muted" style="margin-left:6px">看谁：</span>' + who +
    '<span class="muted" style="margin-left:6px">远近：</span>' + lv + '</div>' +
    '<div class="muted" style="margin-top:4px">' + h(nameOf(z.who)) + ' 现在在 ' + where(s, z.P.pos) + h(s.tileName(z.P.pos)) + '（世界地图上虚线圈的范围）</div>';
}

function keyOf(s){
  var own = s.C.map(function(_, ci){ return s.owner(ci) || "-"; }).join(",");
  return [s.M.pos, s.M.laps, s.M.dice, s.O ? s.O.pos : "", s.O ? s.O.laps : "", s.O ? s.O.dice : "", own, !!world, s.me, ZW, ZR, ZOPEN].join("|");
}
function paint(el, s, title){
  var k = keyOf(s);
  if (keys[el.id] === k && el.innerHTML) return;
  keys[el.id] = k;
  var pts = points(s), z = zoomTarget(s, pts);

  el.innerHTML = (title ? '<h3 style="margin-top:0">🗺️ 环游世界大富翁</h3>' : '') + race(s) + worldSvg(s, pts, z) +
    zoomBar(s, z) + (ZOPEN ? zoomSvg(s, pts, z) : '') +
    '<div class="muted" style="margin-top:6px">粗线＝这一圈走过的路，淡色线＝已经绕完的圈，灰虚线＝整条路线；' +
    '深色国家＝棋盘上的国家，染色＝已被买下（颜色＝主人）；黄圈图标＝机会、命运、机场、监狱等所在的真实地点；🏁＝起点（东京出发）。</div>';
}

// 点「放大看／收起」「看谁」「远近」按钮
document.addEventListener("click", function(e){
  var b = e.target.closest && e.target.closest("[data-mzt],[data-mzw],[data-mzr]");
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b.hasAttribute("data-mzt")) {
    ZOPEN = !ZOPEN;
    try { localStorage.setItem("jp-mono-zoom", ZOPEN ? "1" : "0"); } catch(err){}
  }
  if (b.hasAttribute("data-mzw")) ZW = b.getAttribute("data-mzw");
  if (b.hasAttribute("data-mzr")) ZR = +b.getAttribute("data-mzr");
  keys = {};
  tick();
});

function tick(){
  var s = st(); if (!s || !window.d3) return;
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
}
setInterval(tick, 1500);

})();
