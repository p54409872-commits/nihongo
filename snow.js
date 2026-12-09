// snow.js — ☃️ 圣诞堆雪人（大富翁里）＋ 雪人小广场（地图上，会做动作）＋ 降临节日历 ＋ 圣诞老人的礼物
// 12/1～12/25 可以堆雪人；12/26 起慢慢融化；1/1 全部消失
(function(){
const YEAR=new Date().getFullYear();
function ymd(){const d=new Date();return {m:d.getMonth()+1,d:d.getDate()};}
if(ymd().m!==12) return;

const COIN="❄️",DICE_RATE=5,START_COINS=5,ADV_COINS=3;

// ===== 商店：每个零件单独买 =====
const BALLS={round:["圆滚滚",4],oval:["椭圆",5],long:["长条",5],melon:["西瓜雪顶",10],lemon:["柠檬雪顶",9],orange:["橘子雪顶",9],berry:["草莓雪顶",10],apple:["苹果雪顶",9]};
const TOPB={};Object.keys(BALLS).forEach(k=>{TOPB[k]=[BALLS[k][0],Math.max(3,BALLS[k][1]-1)];});
const ARMS={branch:["树枝",3],mitten:["红手套",5],cane:["拐杖糖",6],wand:["星星魔法棒",8]};
const EYES={coal:["煤球",2],button:["蓝纽扣",3],star:["星星",5],heart:["爱心",5],wink:["眨眼",4]};
const CAT=[
  ["bot","⚪ 下面的大球",BALLS],
  ["top","⚪ 上面的小球",TOPB],
  ["armL","🤚 左手",ARMS],["armR","✋ 右手",ARMS],
  ["eyeL","👁️ 左眼",EYES],["eyeR","👁️ 右眼",EYES],
  ["nose","🥕 鼻子",{carrot:["胡萝卜",3],cherry:["樱桃",4],candy:["糖果",5]}],
  ["mouth","👄 嘴巴",{coal:["煤球笑脸",2],smile:["弯弯笑",3],open:["哈哈大笑",3],cat:["猫咪嘴",4]}],
  ["hat","🎩 帽子",{tophat:["绅士礼帽",6],santa:["圣诞帽",8],beanie:["毛线帽",6],antlers:["驯鹿角",10],crown:["小皇冠",12]}],
  ["scarf","🧣 围巾",{red:["红围巾",4],green:["绿条纹围巾",5],rainbow:["彩虹围巾",8]}],
  ["skin","✨ 皮肤",{white:["经典白",0],pink:["草莓粉雪",12],mint:["薄荷雪",12],ice:["冰晶蓝",15],gold:["金色闪闪",20],rainbow:["彩虹雪",25]}]
];
const CATM={};CAT.forEach(c=>{CATM[c[0]]=c;});

// ===== 雪人会做的动作（用日语说，雪人就会动）=====
// m：能认出来的写法（ます形、辞书形、て形、汉字都行）。顺序有关系：「ふるえ」要排在「ふる」前面
const ACTS=[
  {k:"shiver",w:"ふるえます",zh:"发抖",fx:"❄️",m:["ふるえ","震え","さむ","寒"]},
  {k:"dance",w:"おどります",zh:"跳舞",fx:"✨",m:["おど","踊","ダンス"]},
  {k:"jump",w:"ジャンプします",zh:"跳起来",fx:"",m:["ジャンプ","とび","とぶ","とん","跳","飛"]},
  {k:"spin",w:"まわります",zh:"转圈",fx:"🌀",m:["まわ","回"]},
  {k:"wave",w:"てを ふります",zh:"挥手",fx:"👋",m:["ふり","ふる","ふっ","振","バイバイ","てを"]},
  {k:"walk",w:"あるきます",zh:"走路",fx:"",m:["あるき","あるく","あるい","歩"]},
  {k:"slide",w:"すべります",zh:"滑冰",fx:"⛸️",m:["すべ","滑"]},
  {k:"sing",w:"うたいます",zh:"唱歌",fx:"🎵",m:["うた","歌"]},
  {k:"laugh",w:"わらいます",zh:"笑",fx:"😆",m:["わら","笑"]},
  {k:"cry",w:"なきます",zh:"哭",fx:"💧",m:["なき","なく","ないて","泣"]},
  {k:"bow",w:"おじぎします",zh:"鞠躬",fx:"",m:["おじぎ","辞儀"]},
  {k:"sleep",w:"ねます",zh:"睡觉",fx:"💤",m:["ねま","ねる","ねて","寝","おやすみ"]}
];

// ===== 圣诞单词、句子 =====
const XW=[["クリスマス","","圣诞节"],["サンタクロース","","圣诞老人"],["トナカイ","","驯鹿"],["プレゼント","","礼物"],["ツリー","","圣诞树"],
  ["ケーキ","","蛋糕"],["ゆき","雪","雪"],["ゆきだるま","雪だるま","雪人"],["くつした","靴下","袜子"],["えんとつ","煙突","烟囱"],
  ["ほし","星","星星"],["すず","鈴","铃铛"],["てぶくろ","手袋","手套"],["マフラー","","围巾"],["ぼうし","帽子","帽子"],
  ["そり","","雪橇"],["ろうそく","","蜡烛"],["イルミネーション","","彩灯装饰"],["にんじん","人参","胡萝卜"],["さむい","寒い","冷"],
  ["ふゆやすみ","冬休み","寒假"],["かざります","飾ります","装饰"],["あけます","開けます","打开"],["うたいます","歌います","唱歌"],
  ["メリークリスマス","","圣诞快乐"],["よいおとしを","良いお年を","祝你过个好年"],["おおそうじ","大掃除","大扫除"],
  ["としこしそば","年越しそば","跨年荞麦面"],["てがみ","手紙","信"],["チキン","","鸡肉"]];
const XS=[
  ["クリスマスに ケーキを 食べます。","圣诞节吃蛋糕。",""],
  ["いっしょに ツリーを かざりましょう。","一起装饰圣诞树吧。","〜ましょう ＝ 一起……吧"],
  ["サンタさんに てがみを 書きます。","给圣诞老人写信。",""],
  ["きのう プレゼントを もらいました。","昨天收到了礼物。","〜ました ＝ 过去做了"],
  ["ことしは ゆきが ふりませんでした。","今年没有下雪。","〜ませんでした ＝ 过去没做"],
  ["あした ゆきだるまを 作りましょう。","明天一起堆雪人吧。",""],
  ["そとは とても さむいです。","外面非常冷。",""],
  ["トナカイは そりを ひきます。","驯鹿拉雪橇。",""],
  ["サンタクロースは えんとつから 入ります。","圣诞老人从烟囱进来。","这个说法来自 1823 年的一首诗。"],
  ["日本では クリスマスに チキンを 食べます。","在日本，圣诞节吃炸鸡。","日本的圣诞节流行吃炸鸡和草莓奶油蛋糕。"],
  ["ドイツでは クリスマスマーケットに 行きます。","在德国，大家去圣诞市集。","市集上有热红酒、姜饼和史多伦面包。"],
  ["オーストラリアの クリスマスは 夏です。","澳大利亚的圣诞节在夏天。","很多人在海边烧烤过圣诞。"],
  ["フィンランドに サンタクロース村が あります。","芬兰有圣诞老人村。","在罗瓦涅米，就在北极圈上。"],
  ["ロシアの クリスマスは 1月7日です。","俄罗斯的圣诞节是 1 月 7 日。","东正教按旧历算，所以晚了将近两周。"],
  ["イタリアでは 1月6日に ベファーナが 来ます。","在意大利，1 月 6 日女巫贝法娜会来。","贝法娜骑着扫帚给孩子们送礼物。"],
  ["メキシコでは タマレスを 食べます。","在墨西哥吃玉米粽（tamales）。","12 月 16～24 日每晚还有 Las Posadas 游行。"],
  ["フィリピンでは 9月から クリスマスの じゅんびを します。","菲律宾从 9 月就开始准备圣诞节。","是全世界最长的圣诞季。"],
  ["アイスランドでは クリスマスイブに 本を 読みます。","在冰岛，平安夜读书。","大家互相送书，叫「圣诞图书洪水」。"],
  ["イギリスでは クリスマスプディングを 食べます。","在英国吃圣诞布丁。","还会拉圣诞拉炮，里面有纸皇冠和笑话。"],
  ["中国では クリスマスイブに りんごを あげます。","在中国，平安夜送苹果。","因为「苹」和「平安」的「平」同音。"],
  ["ポーランドでは クリスマスイブに 12しゅるいの りょうりを 食べます。","在波兰，平安夜吃 12 道菜。","桌上还会多留一个空座位给路过的陌生人。"]
];

// ===== 降临节日历：1～25 日的小知识 =====
const ADV=[
  ["🎄","圣诞树的习惯来自德国，后来才传遍全世界。"],
  ["🧦","圣尼古拉斯偷偷往穷人家扔金币，正好掉进晾着的袜子里，这就是挂袜子的由来。"],
  ["🇳🇱","荷兰孩子在 12 月 5 日的圣尼古拉斯节收礼物。"],
  ["🦌","1823 年的一首诗写了 8 头驯鹿拉雪橇、圣诞老人从烟囱下来。"],
  ["🎅","圣诞老人的原型圣尼古拉斯，是 4 世纪米拉（今天的土耳其）的一位主教。"],
  ["🇩🇪","德国的圣诞市集有热红酒、姜饼和史多伦面包。"],
  ["🇯🇵","日本的圣诞节流行吃炸鸡和草莓奶油蛋糕。"],
  ["🇦🇺","澳大利亚的圣诞节在夏天，很多人去海边烧烤。"],
  ["🇫🇮","芬兰罗瓦涅米有圣诞老人村，正好在北极圈上。"],
  ["🇵🇭","菲律宾 9 月就开始过圣诞，是世界上最长的圣诞季。"],
  ["🇮🇸","冰岛有 13 个圣诞小精灵，从 12 月 12 日起每晚来一个。"],
  ["🇸🇪","瑞典 12 月 13 日是圣露西亚节，女孩戴着蜡烛头冠唱歌。"],
  ["🇲🇽","墨西哥从 12 月 16 日到 24 日，每晚都有「Las Posadas」游行。"],
  ["🇬🇧","英国人拉圣诞拉炮，里面有纸皇冠、小礼物和笑话。"],
  ["🇫🇷","法国的圣诞甜点是树干形状的「木柴蛋糕」。"],
  ["🇪🇸","西班牙 12 月 22 日开圣诞大彩票「El Gordo」。"],
  ["🇮🇹","意大利人吃潘娜多妮面包，1 月 6 日女巫贝法娜送礼物。"],
  ["🇵🇱","波兰平安夜吃 12 道菜，还多留一个空座位给陌生人。"],
  ["🇷🇺","俄罗斯、埃塞俄比亚按旧历，1 月 7 日才过圣诞。"],
  ["🔴","红鼻子驯鹿鲁道夫，是 1939 年一家美国百货公司为宣传创造的。"],
  ["🛼","委内瑞拉首都的人会穿溜冰鞋去做圣诞弥撒。"],
  ["🍎","在中国，平安夜送苹果，因为「苹」和「平安」的「平」同音。"],
  ["🎨","1930 年代可口可乐的广告，让「红衣服胖爷爷」的样子传遍世界。"],
  ["🌟","平安夜到啦！今晚圣诞老人要出发送礼物了。"],
  ["🎁","メリークリスマス！今天的格子奖励加倍！"]
];

// ===== 小工具 =====
const f=x=>Math.round(x*10)/10;
function hh(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");}
function rp(a){return a[Math.floor(Math.random()*a.length)];}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function toHira(s){return String(s).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));}
function meltOf(){const d=ymd().d;return d<=25?0:Math.min(0.9,(d-25)/7);}
function canBuild(){return ymd().d<=25;}
function SN(P){
  if(!P) return null;
  if(!P.snow||P.snow.y!==YEAR) P.snow={y:YEAR,coins:START_COINS,got:{"skin:white":1},cur:{skin:"white"},done:false,adv:{}};
  return P.snow;
}
function oSnow(){const O=MONO.other();return O&&O.snow&&O.snow.y===YEAR?O.snow:null;}
function goalMet(k){
  if(typeof dayStat!=="function"||typeof S!=="object"||!S) return false;
  if(S.mkd&&S.mkd[k]&&S.mkd[k].done) return true;
  const x=dayStat(S,k);return x.c>0&&x.c+(x.b||0)>=x.g;
}

// ===== 画雪人（SVG）=====
const SKC={white:"#ffffff",pink:"#ffe1ea",mint:"#dcfff1",ice:"#e2f3ff"};
const FRUIT={melon:"#2f9e44",lemon:"#f6d743",orange:"#f59f2a",berry:"#e03141",apple:"#d6333d"};
function skinDef(id,sk){
  if(sk==="gold") return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#ffd659"/></linearGradient>`;
  if(sk==="rainbow") return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd6e0"/><stop offset=".25" stop-color="#fff3c4"/><stop offset=".5" stop-color="#d7f8d4"/><stop offset=".75" stop-color="#d4ecff"/><stop offset="1" stop-color="#e8dcff"/></linearGradient>`;
  return "";
}
function geo(shape,r){
  if(shape==="oval"||shape==="lemon") return {t:"e",rx:r*1.15,ry:r*0.82};
  if(shape==="long") return {t:"r",w:r*1.4,h:r*2.1};
  if(shape==="berry") return {t:"p"};
  return {t:"c"};
}
function shapeEl(shape,cx,cy,r,attr){
  const g=geo(shape,r);
  if(g.t==="e") return `<ellipse cx="${cx}" cy="${cy}" rx="${f(g.rx)}" ry="${f(g.ry)}" ${attr}/>`;
  if(g.t==="r") return `<rect x="${f(cx-g.w/2)}" y="${f(cy-g.h/2)}" width="${f(g.w)}" height="${f(g.h)}" rx="${f(g.w/2)}" ${attr}/>`;
  if(g.t==="p") return `<path d="M${cx} ${f(cy+r*1.05)} C${f(cx-r*1.35)} ${f(cy+r*0.15)} ${f(cx-r*1.1)} ${f(cy-r*0.95)} ${cx} ${f(cy-r*0.8)} C${f(cx+r*1.1)} ${f(cy-r*0.95)} ${f(cx+r*1.35)} ${f(cy+r*0.15)} ${cx} ${f(cy+r*1.05)}Z" ${attr}/>`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" ${attr}/>`;
}
function topY(shape,cy,r){const g=geo(shape,r);return g.t==="e"?cy-g.ry:g.t==="r"?cy-g.h/2:g.t==="p"?cy-r*0.88:cy-r;}
function capPath(cx,cy,r){
  const y0=cy-r*0.22,L=cx-r*1.5,R=cx+r*1.5,n=6,w=(R-L)/n;
  let d=`M${f(L)} ${f(cy-r*1.6)} L${f(R)} ${f(cy-r*1.6)} L${f(R)} ${f(y0)}`;
  for(let k=0;k<n;k++) d+=` Q${f(R-w*(k+0.5))} ${f(y0+(k%2?-r*0.08:r*0.28))} ${f(R-w*(k+1))} ${f(y0)}`;
  return d+"Z";
}
function ball(shape,cx,cy,r,fill,id,key){
  const st='stroke="#b8c6d6" stroke-width="1.5"';
  if(!FRUIT[shape]) return shapeEl(shape,cx,cy,r,`fill="${fill}" ${st}`);
  const cid=id+"-c"+key;
  let deco="",top="";
  if(shape==="melon") for(let k=-2;k<=2;k++) deco+=`<path d="M${f(cx+k*r*0.42)} ${f(cy-r)} Q${f(cx+k*r*0.55)} ${cy} ${f(cx+k*r*0.42)} ${f(cy+r)}" stroke="#1b6b2c" stroke-width="${f(r*0.12)}" fill="none"/>`;
  if(shape==="berry") [[-.45,.1],[0,.15],[.45,.1],[-.25,.45],[.25,.45],[0,.72],[-.6,-.1],[.6,-.1]].forEach(p=>{deco+=`<ellipse cx="${f(cx+p[0]*r)}" cy="${f(cy+p[1]*r)}" rx="${f(r*0.06)}" ry="${f(r*0.1)}" fill="#ffe066"/>`;});
  if(shape==="orange") [[-.4,.2],[.3,.35],[.1,-.05],[-.1,.55],[.5,0]].forEach(p=>{deco+=`<circle cx="${f(cx+p[0]*r)}" cy="${f(cy+p[1]*r)}" r="${f(r*0.05)}" fill="#d9480f" opacity=".35"/>`;});
  if(shape==="apple"||shape==="lemon") deco+=`<ellipse cx="${f(cx-r*0.45)}" cy="${f(cy+r*0.15)}" rx="${f(r*0.12)}" ry="${f(r*0.25)}" fill="#fff" opacity=".35"/>`;
  const ty=topY(shape,cy,r);
  if(shape==="apple") top=`<path d="M${cx} ${f(ty+2)} q2 -7 6 -9" stroke="#6b3e1f" stroke-width="2.5" fill="none"/><ellipse cx="${cx+9}" cy="${f(ty-6)}" rx="5" ry="2.5" fill="#40c057" transform="rotate(-25 ${cx+9} ${f(ty-6)})"/>`;
  if(shape==="orange") top=`<ellipse cx="${cx+5}" cy="${f(ty-2)}" rx="6" ry="2.8" fill="#40c057" transform="rotate(-20 ${cx+5} ${f(ty-2)})"/>`;
  if(shape==="berry") top=`<path d="M${cx-8} ${f(ty+2)} L${cx-3} ${f(ty-3)} L${cx} ${f(ty+1)} L${cx+3} ${f(ty-3)} L${cx+8} ${f(ty+2)}Z" fill="#2f9e44"/>`;
  if(shape==="lemon") top=`<ellipse cx="${f(cx-r*1.17)}" cy="${cy}" rx="${f(r*0.1)}" ry="${f(r*0.08)}" fill="${FRUIT.lemon}"/><ellipse cx="${f(cx+r*1.17)}" cy="${cy}" rx="${f(r*0.1)}" ry="${f(r*0.08)}" fill="${FRUIT.lemon}"/>`;
  return `<clipPath id="${cid}">${shapeEl(shape,cx,cy,r,"")}</clipPath>`+
    shapeEl(shape,cx,cy,r,`fill="${FRUIT[shape]}" stroke="rgba(0,0,0,.25)" stroke-width="1.2"`)+
    `<g clip-path="url(#${cid})">${deco}<path d="${capPath(cx,cy,r)}" fill="${fill}" stroke="#b8c6d6" stroke-width="1"/></g>`+top;
}
function star(cx,cy,R,fill,st){
  const p=[];
  for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?R*0.45:R;p.push(f(cx+rr*Math.cos(a))+","+f(cy+rr*Math.sin(a)));}
  return `<polygon points="${p.join(" ")}" fill="${fill}" stroke="${st}" stroke-width="1"/>`;
}
function arm(s){
  const x0=42,y0=106,x1=14,y1=84;
  if(s==="branch") return `<g stroke="#7a4a21" stroke-width="3" stroke-linecap="round" fill="none"><path d="M${x0} ${y0} L${x1} ${y1}"/><path d="M24 92 L18 80"/><path d="M19 88 L9 89"/></g>`;
  if(s==="mitten") return `<path d="M${x0} ${y0} L${x1+4} ${y1+4}" stroke="#7a4a21" stroke-width="3" stroke-linecap="round"/><ellipse cx="${x1}" cy="${y1}" rx="7" ry="8.5" fill="#e03141" transform="rotate(-40 ${x1} ${y1})"/><ellipse cx="${x1+7}" cy="${y1-4}" rx="2.8" ry="4" fill="#e03141" transform="rotate(30 ${x1+7} ${y1-4})"/>`;
  if(s==="cane"){const d=`M${x0} ${y0} L${x1+2} ${y1+2} q-6 -6 -1 -11 q5 -4 9 1`;return `<path d="${d}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#e03141" stroke-width="5" fill="none" stroke-dasharray="4 4"/>`;}
  if(s==="wand") return `<path d="M${x0} ${y0} L${x1+3} ${y1+3}" stroke="#b07a2a" stroke-width="2.5" stroke-linecap="round"/>`+star(x1,y1,7,"#ffd43b","#e0a800");
  return "";
}
function eye(s,x,y){
  if(s==="coal") return `<circle cx="${x}" cy="${y}" r="3.2" fill="#222"/>`;
  if(s==="button") return `<circle cx="${x}" cy="${y}" r="3.6" fill="#3b6fd8" stroke="#223" stroke-width=".6"/><circle cx="${x-1}" cy="${y}" r=".7" fill="#fff"/><circle cx="${x+1}" cy="${y}" r=".7" fill="#fff"/>`;
  if(s==="star") return star(x,y,4.5,"#ffd43b","#c99a00");
  if(s==="heart") return `<path d="M${x} ${y+3.5} C${x-6} ${y-1} ${x-3} ${y-5.5} ${x} ${y-2} C${x+3} ${y-5.5} ${x+6} ${y-1} ${x} ${y+3.5}Z" fill="#ff5c8a"/>`;
  if(s==="wink") return `<path d="M${x-3.5} ${y} Q${x} ${y-3.5} ${x+3.5} ${y}" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return "";
}
function nose(s,y){
  if(s==="carrot") return `<polygon points="59,${y-2.5} 59,${y+2.5} 75,${y+0.5}" fill="#f28c28" stroke="#d9480f" stroke-width=".8"/>`;
  if(s==="cherry") return `<circle cx="60" cy="${y}" r="3.8" fill="#d62839"/><circle cx="58.8" cy="${y-1.2}" r="1" fill="#fff"/>`;
  if(s==="candy") return `<circle cx="60" cy="${y}" r="3.8" fill="#fff" stroke="#e03141" stroke-width="2" stroke-dasharray="2.5 2"/>`;
  return "";
}
function mouth(s,y){
  if(s==="coal") return [[-8,0],[-4,2],[0,3],[4,2],[8,0]].map(p=>`<circle cx="${60+p[0]}" cy="${y+p[1]}" r="1.6" fill="#222"/>`).join("");
  if(s==="smile") return `<path d="M52 ${y} Q60 ${y+7} 68 ${y}" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if(s==="open") return `<path d="M53 ${y} L67 ${y} Q60 ${y+10} 53 ${y}Z" fill="#8a1c2b"/>`;
  if(s==="cat") return `<path d="M53 ${y} Q56.5 ${y+4} 60 ${y} Q63.5 ${y+4} 67 ${y}" stroke="#222" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  return "";
}
function hat(s,ty){
  ty=f(ty);
  if(s==="tophat") return `<rect x="43" y="${ty-3}" width="34" height="5" rx="2" fill="#222"/><rect x="49" y="${ty-24}" width="22" height="22" rx="2" fill="#222"/><rect x="49" y="${ty-8}" width="22" height="4" fill="#c92a2a"/>`;
  if(s==="santa") return `<path d="M44 ${ty+1} Q50 ${ty-20} 66 ${ty-24} Q78 ${ty-22} 80 ${ty-10} L76 ${ty+1}Z" fill="#d6333d"/><rect x="41" y="${ty-3}" width="38" height="7" rx="3.5" fill="#fff" stroke="#ddd"/><circle cx="80" cy="${ty-10}" r="4.5" fill="#fff" stroke="#ddd"/>`;
  if(s==="beanie") return `<path d="M42 ${ty+2} Q42 ${ty-20} 60 ${ty-21} Q78 ${ty-20} 78 ${ty+2}Z" fill="#3b82c4"/><rect x="41" y="${ty-2}" width="38" height="6" rx="3" fill="#2f6aa1"/><path d="M46 ${ty-8} H74 M48 ${ty-14} H72" stroke="#fff" stroke-width="2"/><circle cx="60" cy="${ty-22}" r="5" fill="#fff"/>`;
  if(s==="crown") return `<polygon points="45,${ty+1} 45,${ty-12} 52,${ty-5} 60,${ty-16} 68,${ty-5} 75,${ty-12} 75,${ty+1}" fill="#ffd43b" stroke="#d4a017"/><circle cx="60" cy="${ty-4}" r="2" fill="#e03141"/><circle cx="50" cy="${ty-3}" r="1.5" fill="#4dabf7"/><circle cx="70" cy="${ty-3}" r="1.5" fill="#4dabf7"/>`;
  if(s==="antlers") return `<g stroke="#8b5a2b" stroke-width="3" fill="none" stroke-linecap="round"><path d="M50 ${ty+2} L44 ${ty-16} M46 ${ty-10} L38 ${ty-14} M45 ${ty-14} L49 ${ty-21}"/><path d="M70 ${ty+2} L76 ${ty-16} M74 ${ty-10} L82 ${ty-14} M75 ${ty-14} L71 ${ty-21}"/></g><rect x="46" y="${ty-2}" width="28" height="4" rx="2" fill="#d6333d"/>`;
  return "";
}
function scarf(k,id){
  const c1=k==="red"?"#d6333d":k==="green"?"#2f9e44":`url(#${id}-sc)`;
  let s=`<rect x="39" y="88" width="42" height="9" rx="4.5" fill="${c1}"/><rect x="63" y="93" width="9" height="20" rx="3" fill="${c1}" transform="rotate(-10 67 93)"/>`;
  if(k==="green") s+=`<path d="M46 88 V97 M54 88 V97 M62 88 V97 M70 88 V97" stroke="#fff" stroke-width="2"/>`;
  return s;
}
let SVGN=0;
function svg(c,W,melt){
  const id="snw"+(++SVGN),sk=c.skin||"white";
  const fill=(sk==="gold"||sk==="rainbow")?`url(#${id}-sk)`:(SKC[sk]||"#fff");
  const TCY=72,TR=21,BCY=124,BR=30;
  const defs=skinDef(id+"-sk",sk)+
    (sk==="ice"?`<filter id="${id}-gl" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#6ec1ff"/></filter>`:"")+
    (c.scarf==="rainbow"?`<linearGradient id="${id}-sc"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".33" stop-color="#ffd43b"/><stop offset=".66" stop-color="#51cf66"/><stop offset="1" stop-color="#4dabf7"/></linearGradient>`:"");
  let b="";
  // 手单独包一层，做动作时手会动
  if(c.armL) b+=`<g class="snAL">${arm(c.armL)}</g>`;
  if(c.armR) b+=`<g transform="translate(120 0) scale(-1 1)"><g class="snAR">${arm(c.armR)}</g></g>`;
  b+=c.bot?ball(c.bot,60,BCY,BR,fill,id,"b"):`<circle cx="60" cy="${BCY}" r="${BR}" fill="none" stroke="#9fb3c8" stroke-dasharray="4 4"/>`;
  b+=c.top?ball(c.top,60,TCY,TR,fill,id,"t"):`<circle cx="60" cy="${TCY}" r="${TR}" fill="none" stroke="#9fb3c8" stroke-dasharray="4 4"/>`;
  if(c.scarf) b+=scarf(c.scarf,id);
  if(c.eyeL) b+=eye(c.eyeL,52,TCY-4);
  if(c.eyeR) b+=eye(c.eyeR,68,TCY-4);
  if(c.nose) b+=nose(c.nose,TCY+2);
  if(c.mouth) b+=mouth(c.mouth,TCY+10);
  if(c.hat) b+=hat(c.hat,topY(c.top||"round",TCY,TR));
  const sy=(1-melt*0.55).toFixed(3),sx=(1+melt*0.18).toFixed(3);
  return `<svg viewBox="0 0 120 165" width="${f(W)}" height="${f(W*165/120)}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>`+
    `<ellipse cx="60" cy="157" rx="${f(26+melt*26)}" ry="${f(4+melt*3)}" fill="${melt?"#bfe3ff":"rgba(0,0,0,.08)"}"/>`+
    `<g transform="translate(60 156) scale(${sx} ${sy}) translate(-60 -156)"${sk==="ice"?` filter="url(#${id}-gl)"`:""}>${b}</g></svg>`;
}

// ===== 样式 =====
document.head.insertAdjacentHTML("beforeend",`<style>
.sn-coins{font-size:15px;margin:4px 0 8px}
.sn-tabs,.sn-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.sn-tabs .mini.on,.sn-chips .mini.on{background:#1f6b45;color:#fff;border-color:#1f6b45}
.sn-wrap{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}
.sn-stage{background:linear-gradient(#dbeeff,#f7fbff 70%,#fff);border-radius:14px;padding:8px 10px;border:1px solid #d6e6f5;display:inline-block}
.sn-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px}
.sn-it{border:2px solid var(--line);border-radius:10px;background:#fff;padding:6px;text-align:left;cursor:pointer;font-size:13px;line-height:1.4}
.sn-it span{display:block;color:#888;font-size:12px}
.sn-it.on{border-color:#1f6b45;background:#eef9f1}
.sn-it.try{border-color:#d4a017;background:#fff8e1}
.sn-adv{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px}
.sn-day{border:2px solid var(--line);border-radius:10px;background:#fff;padding:6px 2px;cursor:pointer;font-size:20px;line-height:1.2}
.sn-day small{display:block;font-size:11px;color:#888}
.sn-day.ready{border-color:#c0392b;background:#fff0ee;animation:snpulse 1.4s infinite}
.sn-day.op{background:#eef9f1;border-color:#1f6b45}
.sn-day.lock,.sn-day.miss{opacity:.5}
@keyframes snpulse{50%{transform:scale(1.06)}}

/* 雪人小广场（地图卡片里） */
#sn-box{margin:10px 0;padding:10px 12px;border-radius:14px;background:linear-gradient(#e3f1ff,#f8fcff);border:1px solid #d6e6f5}
.sn-title{font-weight:bold;margin-bottom:4px}
.sn-title .muted{font-weight:normal;font-size:12px;margin-left:6px}
.sn-figs{display:flex;justify-content:center;gap:28px;align-items:flex-end;min-height:140px}
.sn-slot{position:relative;text-align:center}
.sn-nm{font-size:12px;color:#555}
.sn-fig{display:inline-block;transform-origin:50% 95%}
.sn-say{text-align:center;font-size:14px;min-height:20px;margin:4px 0;color:#1f6b45}
.sn-ctl .inputrow{display:flex;gap:6px}
.sn-ctl .inputrow input{flex:1;min-width:0;font-size:16px;padding:6px 10px;border:1px solid var(--line);border-radius:8px}
.sn-ctl .mini .muted{font-size:11px}
.sn-fx{position:absolute;top:10%;font-size:18px;pointer-events:none;animation:snfx 1.8s ease-out forwards}
@keyframes snfx{from{opacity:1;transform:translate(0,0)}to{opacity:0;transform:translate(12px,-46px)}}
.snAL,.snAR{transform-box:fill-box;transform-origin:100% 100%}

.sn-idle .sn-fig{animation:snbob 3s ease-in-out infinite}
@keyframes snbob{50%{transform:translateY(-3px)}}
.sn-a-dance .sn-fig{animation:sndance .6s ease-in-out 4}
.sn-a-dance .snAL,.sn-a-dance .snAR{animation:snwave .3s ease-in-out 8}
@keyframes sndance{0%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(-12deg) translateY(-6px)}75%{transform:rotate(12deg) translateY(-6px)}}
.sn-a-jump .sn-fig{animation:snjump .6s cubic-bezier(.3,.7,.4,1) 3}
@keyframes snjump{0%,100%{transform:translateY(0) scaleY(1)}10%{transform:scaleY(.85)}45%{transform:translateY(-28px) scaleY(1.05)}}
.sn-a-spin .sn-fig{animation:snspin 1.2s ease-in-out 2}
@keyframes snspin{from{transform:perspective(400px) rotateY(0)}to{transform:perspective(400px) rotateY(360deg)}}
.sn-a-wave .sn-fig{animation:sntilt 2.4s ease-in-out}
.sn-a-wave .snAR{animation:snwave .4s ease-in-out 6}
@keyframes sntilt{25%,75%{transform:rotate(-4deg)}}
@keyframes snwave{50%{transform:rotate(-35deg)}}
.sn-a-walk .sn-fig{animation:snwalk 2.4s ease-in-out}
@keyframes snwalk{0%,100%{transform:translateX(0)}12%{transform:translate(6px,-4px)}25%{transform:translateX(12px)}37%{transform:translate(18px,-4px)}50%{transform:translateX(24px)}62%{transform:translate(18px,-4px)}75%{transform:translateX(12px)}87%{transform:translate(6px,-4px)}}
.sn-a-slide .sn-fig{animation:snslide 2.4s ease-in-out}
@keyframes snslide{25%{transform:translateX(-24px) rotate(-6deg)}75%{transform:translateX(24px) rotate(6deg)}}
.sn-a-sing .sn-fig{animation:snsway 1.2s ease-in-out 2}
@keyframes snsway{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
.sn-a-laugh .sn-fig{animation:snlaugh .18s linear 12}
@keyframes snlaugh{50%{transform:translateY(-3px) scale(1.03)}}
.sn-a-cry .sn-fig{animation:sncry 2.4s ease-in-out}
@keyframes sncry{30%,80%{transform:translateY(3px) scaleY(.94)}}
.sn-a-bow .sn-fig{animation:snbow 1.2s ease-in-out 2}
@keyframes snbow{40%,60%{transform:perspective(300px) rotateX(28deg)}}
.sn-a-sleep .sn-fig{animation:snsleep 2.4s ease-in-out}
@keyframes snsleep{30%,80%{transform:rotate(-14deg)}}
.sn-a-shiver .sn-fig{animation:snshiver .08s linear 30}
@keyframes snshiver{25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}
.sn-a-huh .sn-fig{animation:snhuh 1.2s ease-in-out}
@keyframes snhuh{30%,70%{transform:rotate(10deg)}}
@media (prefers-reduced-motion:reduce){.sn-idle .sn-fig{animation:none}}
</style>`);

// ===== 雪人面板（显示在大富翁里）=====
let TAB="build",CATSEL="bot",TRY=null,ADVSHOW="";
function panel(){
  const M=MONO.me();if(!M) return;
  const s=SN(M),open=canBuild(),on=MONO.nameOf(MONO.oid());
  const tabs=[["build","☃️ 我的雪人"],["coin",COIN+" 赚雪花币"],["adv","🗓️ 降临节日历"],["other","👀 "+on+"的雪人"]];
  let html=`<div class="qhead">☃️ 圣诞堆雪人</div>
    <div class="sn-coins">${COIN} 雪花币 <b>${s.coins}</b>　·　🎲 骰子 <b>${M.dice}</b></div>
    ${open?"":`<div class="hint">圣诞节过完了，雪人正在慢慢融化，1 月 1 日会消失。商店已经关门啦。</div>`}
    <div class="sn-tabs">${tabs.map(t=>`<button class="mini${TAB===t[0]?" on":""}" data-sn="tab:${t[0]}">${hh(t[1])}</button>`).join("")}</div>`;
  if(TAB==="build") html+=buildHtml(s,open);
  else if(TAB==="coin") html+=coinHtml(s,M,open);
  else if(TAB==="adv") html+=advHtml(s);
  else html+=otherHtml(on);
  MONO.ev(html,[{t:"返回大富翁",f:function(){TRY=null;ADVSHOW="";MONO.home();}}]);
  const e=document.getElementById("mono-ev");
  if(e) e.querySelectorAll("[data-sn]").forEach(b=>{b.onclick=function(){act(b.dataset.sn);};});
}
function buildHtml(s,open){
  const view=Object.assign({},s.cur);if(TRY) view[TRY.c]=TRY.k;
  const c=CATM[CATSEL];
  let x=`<div class="sn-wrap"><div class="sn-stage">${svg(view,150,meltOf())}</div><div style="flex:1;min-width:220px">`;
  x+=`<div class="sn-chips">${CAT.map(y=>`<button class="mini${CATSEL===y[0]?" on":""}" data-sn="cat:${y[0]}">${y[1]}</button>`).join("")}</div>`;
  x+=`<div class="sn-items">`+Object.keys(c[2]).map(k=>{
    const nm=c[2][k][0],pr=c[2][k][1],own=!!s.got[c[0]+":"+k],on=s.cur[c[0]]===k,tr=TRY&&TRY.c===c[0]&&TRY.k===k;
    const st=own?(on?"戴着 · 点一下取下":"已拥有 · 点一下戴上"):(tr?"👀 试穿中":pr+" "+COIN);
    return `<button class="sn-it${on?" on":""}${tr?" try":""}" data-sn="it:${k}"><b>${hh(nm)}</b><span>${st}</span></button>`;
  }).join("")+`</div>`;
  if(TRY){
    const nm=CATM[TRY.c][2][TRY.k][0],pr=CATM[TRY.c][2][TRY.k][1];
    x+=`<div class="btns"><button class="btn main" data-sn="buy" ${s.coins<pr||!open?"disabled":""}>买下「${hh(nm)}」（${pr} ${COIN}）</button><button class="btn" data-sn="untry">不试了</button></div>`+
      (s.coins<pr?`<div class="muted">雪花币不够，去「${COIN} 赚雪花币」答题，或者用骰子换。</div>`:"");
  }
  const ready=s.cur.bot&&s.cur.top;
  x+=s.done?`<div class="cheer">✅ 已经放到地图上的「雪人小广场」了，改装以后会自动更新。</div>`
    :`<div class="btns"><button class="btn${ready?" main":""}" data-sn="done" ${ready&&open?"":"disabled"}>🎄 堆好了！放到小广场</button></div>`;
  x+=`<div class="muted">${ready?"":"至少要有下面的大球和上面的小球才能放出去。"}每个零件单独购买，左右手、左右眼可以不一样。</div>`;
  return x+`</div></div>`;
}
function coinHtml(s,M,open){
  return `<div class="note">每答一题要先投 1 ${COIN}：答对拿回 2 ${COIN}，答错不再扣，但投进去的那 1 个拿不回来。<br>题目有圣诞单词、圣诞句子，还有平时的日语题。</div>
    <div class="btns"><button class="btn main" data-sn="quiz" ${s.coins<1||!open?"disabled":""}>投 1 ${COIN} 答一题</button>
    <button class="btn" data-sn="dice" ${M.dice<1||!open?"disabled":""}>🎲 用 1 次骰子换 ${DICE_RATE} ${COIN}</button></div>`;
}
function advHtml(s){
  const t=today(),pre=t.slice(0,8);
  let cells="";
  for(let n=1;n<=25;n++){
    const k=pre+String(n).padStart(2,"0");
    let cls,lab;
    if(s.adv[n]){cls="op";lab=ADV[n-1][0];}
    else if(k>t){cls="lock";lab="🔒";}
    else if(goalMet(k)){cls="ready";lab="🎁";}
    else{cls="miss";lab="❄️";}
    cells+=`<button class="sn-day ${cls}" data-sn="day:${n}"><small>${n}</small><span>${lab}</span></button>`;
  }
  return `<div class="muted">那天完成每日目标，就能打开那天的格子：里面有一个圣诞小知识和 ${ADV_COINS} ${COIN}（25 日加倍）。之前达标但忘了开的格子也能补开。</div>`+
    (ADVSHOW?`<div class="celebrate">${ADVSHOW}</div>`:"")+`<div class="sn-adv">${cells}</div>`;
}
function otherHtml(on){
  const os=oSnow();
  if(!os||!(os.cur.bot||os.cur.top)) return `<div class="muted">${hh(on)} 还没开始堆雪人。</div>`;
  return `<div style="text-align:center"><div class="sn-stage">${svg(os.cur,170,meltOf())}</div><div class="muted">${os.done?"已经放到小广场了":"还在堆……"}</div></div>`;
}
function act(a){
  const M=MONO.me(),s=SN(M),open=canBuild();
  const i=a.indexOf(":"),cmd=i<0?a:a.slice(0,i),arg=i<0?"":a.slice(i+1);
  if(cmd==="tab"){TAB=arg;TRY=null;ADVSHOW="";return panel();}
  if(cmd==="cat"){CATSEL=arg;TRY=null;return panel();}
  if(cmd==="it"){
    if(s.got[CATSEL+":"+arg]){
      if(s.cur[CATSEL]===arg){if(CATSEL==="skin") s.cur.skin="white"; else delete s.cur[CATSEL];}
      else s.cur[CATSEL]=arg;
      TRY=null;MONO.save();
    } else TRY={c:CATSEL,k:arg};
    return panel();
  }
  if(cmd==="untry"){TRY=null;return panel();}
  if(cmd==="buy"){
    if(!TRY||!open) return;
    const it=CATM[TRY.c][2][TRY.k];
    if(s.coins<it[1]){MONO.toast("雪花币不够");return;}
    s.coins-=it[1];s.got[TRY.c+":"+TRY.k]=1;s.cur[TRY.c]=TRY.k;
    MONO.log("☃️ 买了雪人零件「"+it[0]+"」");TRY=null;MONO.save();MONO.toast("买好了，已经戴上！");
    return panel();
  }
  if(cmd==="done"){
    if(!(s.cur.bot&&s.cur.top)) return;
    s.done=true;MONO.save();MONO.burst();MONO.toast("☃️ 雪人放到地图上的小广场啦！");renderStage(true);
    return panel();
  }
  if(cmd==="quiz") return quizQ();
  if(cmd==="dice"){
    if(M.dice<1||!open) return;
    M.dice--;s.coins+=DICE_RATE;MONO.log("🎲 用 1 次骰子换了 "+DICE_RATE+" 雪花币");MONO.save();
    return panel();
  }
  if(cmd==="day"){
    const n=+arg,t=today(),k=t.slice(0,8)+String(n).padStart(2,"0"),fx=ADV[n-1];
    if(s.adv[n]){ADVSHOW=fx[0]+" "+hh(fx[1]);return panel();}
    if(k>t){MONO.toast("还没到这一天哦");return;}
    if(!goalMet(k)){MONO.toast(k===t?"完成今天的每日目标就能打开！":"那天没有完成每日目标，这一格打不开了");return;}
    const g=n===25?ADV_COINS*2:ADV_COINS;
    s.adv[n]=1;s.coins+=g;MONO.save();MONO.burst();
    ADVSHOW=fx[0]+" "+hh(fx[1])+` <b>+${g} ${COIN}</b>`;
    return panel();
  }
}

// ===== 投币答题 =====
function xq(){
  const r=Math.random();
  if(r<0.35){
    const t=rp(XW),ds=shuf(XW.filter(x=>x[2]!==t[2])).slice(0,3);
    return {head:"🎄 这个圣诞单词是什么意思？",q:hh(t[1]||t[0])+(t[1]?` <span class="muted">（${hh(t[0])}）</span>`:""),
      o:[t].concat(ds).map(x=>hh(x[2])),a:0,ex:"",say:t[0]};
  }
  if(r<0.7||!MONO.makeQ){
    const t=rp(XS),ds=shuf(XS.filter(x=>x!==t)).slice(0,3);
    return {head:"🎅 这句话是什么意思？",q:hh(t[0]),o:[t].concat(ds).map(x=>hh(x[1])),a:0,ex:t[2]?hh(t[2]):"",say:t[0]};
  }
  return MONO.makeQ()||xq();
}
function quizQ(){
  const M=MONO.me(),s=SN(M);
  if(s.coins<1){MONO.toast("雪花币不够了，先用骰子换一些吧");TAB="coin";return panel();}
  s.coins--;M.lastAct=today();MONO.save();
  const q=xq(),ord=shuf(q.o.map((_,k)=>k));
  MONO.ev(`<div class="qtop">☃️ 堆雪人答题 · 已投 1 ${COIN}（答对拿回 2 个）</div><div class="qhead">${q.head}</div>`+
    `<div style="font-size:21px;margin:8px 0">${q.q}${q.say?` <button class="mini" data-say="${hh(q.say)}">🔊</button>`:""}</div>`+
    ord.map(k=>`<button class="opt" data-k="${k}">${q.o[k]}</button>`).join("")+`<div id="sn-fb"></div>`,[]);
  const e=document.getElementById("mono-ev");
  e.querySelectorAll(".opt").forEach(b=>{b.onclick=function(){
    if(b.disabled) return;
    const ok=+b.dataset.k===q.a;
    e.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.k===q.a) x.classList.add("right");});
    if(!ok) b.classList.add("wrong");
    const s2=SN(MONO.me());if(ok) s2.coins+=2;MONO.save();
    document.getElementById("sn-fb").innerHTML=(ok?`<div class="ok-h">✅ 正确！+2 ${COIN}</div>`:`<div class="ng-h">❌ 正确答案是「${q.o[q.a]}」</div>`)+
      (q.ex?`<div class="note">${q.ex}</div>`:"")+`<div class="sn-coins">现在有 ${s2.coins} ${COIN}</div>`+
      `<div class="btns"><button class="btn main" id="sn-again" ${s2.coins<1?"disabled":""}>再投 1 ${COIN} 继续</button><button class="btn" id="sn-back">回去堆雪人</button></div>`;
    document.getElementById("sn-again").onclick=quizQ;
    document.getElementById("sn-back").onclick=function(){TAB="build";panel();};
  };});
}

// ===== 雪人小广场：放在「环游世界大富翁」地图卡片里，用日语让雪人做动作 =====
let SKEY="",SEEN=null,INPV="",INFOCUS=false;
function stageCard(){
  const a=document.getElementById("mono-map");
  if(a) return a;
  return Array.prototype.find.call(document.querySelectorAll(".card"),c=>/环游世界大富翁/.test(c.textContent)&&!c.closest("#mono-ov"));
}
function matchAct(v){
  const a=String(v||"").replace(/[\s\u3000]/g,""),b=toHira(a);
  if(!a) return null;
  for(const x of ACTS) for(const m of x.m) if(a.indexOf(m)>=0||b.indexOf(toHira(m))>=0) return x;
  return null;
}
function play(slotId,k,who,word){
  const el=document.getElementById(slotId);if(!el) return;
  el.className="sn-slot";void el.offsetWidth;el.classList.add("sn-a-"+k);
  const a=ACTS.find(x=>x.k===k);
  if(a&&a.fx) for(let n=0;n<3;n++){
    const s=document.createElement("span");
    s.className="sn-fx";s.textContent=a.fx;
    s.style.left=(25+Math.random()*50)+"%";s.style.animationDelay=(n*0.45)+"s";
    el.appendChild(s);setTimeout(()=>s.remove(),3000);
  }
  const say=document.getElementById("sn-say");
  if(say) say.textContent=who+"的雪人："+(word||(a?a.w:""))+(k==="huh"?"":"！");
  clearTimeout(el._t);
  el._t=setTimeout(()=>{el.className="sn-slot sn-idle";},2700);
}
function doAct(k,said){
  const M=MONO.me(),s=SN(M),a=ACTS.find(x=>x.k===k);if(!a) return;
  play("sn-slot-me",k,MONO.nameOf(MONO.pid()),a.w);
  if(typeof speak==="function") try{speak(a.w.replace(/\s/g,""));}catch(e){}
  s.act={k,t:Date.now()};MONO.save();   // 对方那边也会看到这个动作
}
function cmd(){
  const inp=document.getElementById("sn-cmd");if(!inp) return;
  const v=inp.value.trim();if(!v) return;
  const a=matchAct(v);
  if(a){doAct(a.k);INPV="";inp.value="";}
  else{
    play("sn-slot-me","huh",MONO.nameOf(MONO.pid()),"🤔「"+v+"」？听不懂……试试下面的词吧");
  }
}
function buildCtl(ctl){
  ctl.innerHTML=`<div class="inputrow"><input type="text" id="sn-cmd" placeholder="用日语说个动作：おどります / ジャンプ / ねます" autocomplete="off"><button class="btn main" id="sn-go">やって！</button></div>`+
    `<div class="sn-chips">${ACTS.map(a=>`<button class="mini" data-act="${a.k}">${a.w}<span class="muted">（${a.zh}）</span></button>`).join("")}</div>`;
  const inp=ctl.querySelector("#sn-cmd");
  inp.value=INPV;
  inp.oninput=function(){INPV=inp.value;};
  inp.onfocus=function(){INFOCUS=true;};
  inp.onblur=function(){INFOCUS=false;};
  inp.onkeydown=function(e){if(e.key==="Enter"&&!e.isComposing){e.preventDefault();cmd();}};
  ctl.querySelector("#sn-go").onclick=cmd;
  ctl.querySelectorAll("[data-act]").forEach(b=>{b.onclick=function(){doAct(b.dataset.act);};});
  if(INFOCUS) inp.focus();
}
function renderStage(force){
  const card=stageCard();
  const M=MONO.me(),mine=M&&M.snow&&M.snow.y===YEAR&&M.snow.done?M.snow:null;
  const os=oSnow(),his=os&&os.done?os:null;
  let box=document.getElementById("sn-box");
  if(!card||(!mine&&!his)){if(box) box.remove();return;}
  if(!box||!card.contains(box)){
    if(box) box.remove();
    box=document.createElement("div");box.id="sn-box";
    box.innerHTML=`<div class="sn-title">☃️ 雪人小广场<span class="muted">用日语说一个动作，雪人就会动起来</span></div>`+
      `<div class="sn-figs" id="sn-figs"></div><div class="sn-say" id="sn-say"></div><div class="sn-ctl" id="sn-ctl"></div>`;
    // 放在地图上方；找不到地图就放在卡片最后
    const mp=card.querySelector("svg");let n=mp;
    while(n&&n.parentNode!==card) n=n.parentNode;
    if(n) card.insertBefore(box,n); else card.appendChild(box);
    SKEY="";
  }
  const melt=meltOf(),key=JSON.stringify([mine&&mine.cur,his&&his.cur,melt]);
  if(force||key!==SKEY){
    SKEY=key;
    const one=(sn,id,slot)=>`<div class="sn-slot sn-idle" id="${slot}"><div class="sn-fig">${svg(sn.cur,92,melt)}</div><div class="sn-nm">${hh(MONO.nameOf(id))}</div></div>`;
    document.getElementById("sn-figs").innerHTML=(mine?one(mine,MONO.pid(),"sn-slot-me"):"")+(his?one(his,MONO.oid(),"sn-slot-ot"):"");
  }
  const ctl=document.getElementById("sn-ctl");
  if(mine&&!ctl.firstChild) buildCtl(ctl);
  if(!mine&&ctl.firstChild) ctl.innerHTML="";
  // 对方让她的雪人做了动作：这边也播一次
  if(SEEN===null) SEEN=(his&&his.act&&Date.now()-his.act.t>60000)?his.act.t:0;
  if(his&&his.act&&his.act.t>SEEN){
    SEEN=his.act.t;
    const a=ACTS.find(x=>x.k===his.act.k);
    play("sn-slot-ot",his.act.k,MONO.nameOf(MONO.oid()),a?a.w:"");
  }
}

// ===== 大富翁里加「☃️ 堆雪人」按钮 =====
function inject(){
  const a=document.getElementById("mono-act");
  if(!a||document.getElementById("sn-open")) return;
  const b=document.createElement("button");
  b.className="btn";b.id="sn-open";b.textContent="☃️ 堆雪人";
  b.onclick=function(){if(MONO.busy()){MONO.toast("先把这一步做完");return;}TAB="build";TRY=null;panel();};
  a.insertBefore(b,a.children[1]||null);
}

// ===== 🎅 12 月 25 日：圣诞老人送每个人 1 张特权 =====
function santa(){
  if(typeof setup==="undefined"||setup||typeof S!=="object"||!S) return;
  if(ymd().d!==25||S.santaY===YEAR) return;
  S.santaY=YEAR;S.vouch=(S.vouch||0)+1;
  if(typeof save==="function") save();
  try{if(typeof renderAll==="function") renderAll();}catch(e){}
  const who=typeof pname==="function"?hh(pname()):"你";
  const o=document.createElement("div");
  o.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:9500;overflow:auto";
  o.innerHTML=`<div class="card" style="max-width:360px;margin:18vh auto;text-align:center;padding:20px"><div style="font-size:56px">🎅🎁</div>
    <div class="qhead" style="justify-content:center">圣诞老人来过了！</div>
    <p>送给${who} <b>1 张特权</b>：每日目标做到一半以后，可以抵掉 25 题。<br>在「今日PK」里使用，不会过期。</p>
    <div class="btns" style="justify-content:center"><button class="btn main">谢谢圣诞老人！</button></div></div>`;
  o.querySelector("button").onclick=function(){o.remove();};
  document.body.appendChild(o);
}

setInterval(function(){
  try{santa();}catch(e){console.error(e);}
  if(!window.MONO||!MONO.ready||!MONO.ready()) return;
  try{inject();renderStage(false);}catch(e){console.error(e);}
},600);
})();
