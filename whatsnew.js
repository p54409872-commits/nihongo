// whatsnew.js — 更新说明：有新功能时，打开网站先弹出说明（每个人只看一次）
// 以后每次更新，只要替换下面 NEWS 这一段就行。id 换成新的日期，大家就会再看到一次。
(function(){
const NEWS={
  id:"2026-12-09c",
  title:"🎄 新功能来啦！",
  items:[
    {e:"🎄",t:"圣诞主题",d:"12 月整个网站换成圣诞装扮：彩灯、雪花、倒计时。雪花晃眼的话，可以点横幅上的「关掉雪花」。1 月 1 日恢复原样。"},
    {e:"☃️",t:"大富翁里可以堆雪人",d:"每题先投 1 ❄️ 雪花币，答对拿回 2 个。用雪花币买雪球、手、眼睛、帽子、围巾、皮肤，每个零件单独买，左右手、左右眼可以不一样。1 次骰子能换 5 ❄️。"},
    {e:"💃",t:"雪人会动",d:"堆好的雪人会站在「环游世界大富翁」地图上的雪人小广场。用日语输入一个动作（比如「おどります」「ジャンプします」「ねます」），雪人就会动起来，对方也看得到！"},
    {e:"🗓️",t:"降临节日历",d:"在「☃️ 堆雪人」里。每天完成每日目标，就能打开当天的格子：一个圣诞小知识＋3 ❄️。"},
    {e:"🔁",t:"补题",d:"没达标的日子，3 天内可以补！题量是「还差的题数 × 1.5」。在「今日PK」下面点「开始补题」，补题时做的题不算今天的。补完一天 🎲 +2，正确率 90% 以上再 +1，欠的全部补完再 +3（12 月还送 5 ❄️）。PK 输赢不变。"},
    {e:"📅",t:"本周全勤",d:"周一到周日 7 天都达标（补达标也算），就送 🎲 +3。「今日PK」下面能看到这周的进度。"},
    {e:"🎅",t:"圣诞老人的礼物",d:"12 月 25 日打开网站，每个人都会收到 1 张特权。"},
    {who:"yueyue",e:"🌱",t:"闯关变聪明了",d:"会了的少练，不会的多练。错题在第 3、5、10、21 天回来，连续答对 2 次就毕业。测试 15 题，对 14 题就通关，随时可以考。"},
    {who:"yueyue",e:"🎫",t:"每日目标和特权",d:"每日目标变成 75 题。前一天达标、正确率超过 90%，就得 1 张特权；当天做到一半以后，1 张能抵 25 题。特权可以攒着，不会过期。"}
  ]
};

function hh(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");}
document.head.insertAdjacentHTML("beforeend",`<style>
#wn-ov{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9600;overflow:auto;padding:12px}
#wn-ov .card{max-width:520px;margin:8vh auto;padding:20px}
.wn-it{display:flex;gap:10px;padding:10px 0;border-bottom:1px dashed var(--line)}
.wn-it:last-of-type{border-bottom:none}
.wn-e{font-size:28px;line-height:1.2}
.wn-it b{display:block;margin-bottom:2px}
.wn-it div{font-size:14px;line-height:1.7}
</style>`);

function show(){
  if(typeof setup==="undefined"||setup||typeof S!=="object"||!S||typeof pid!=="string") return;
  if(S.newsSeen===NEWS.id||document.getElementById("wn-ov")) return;
  const list=NEWS.items.filter(x=>!x.who||x.who===pid);

  if(!list.length) return;
  const o=document.createElement("div");o.id="wn-ov";
  o.innerHTML=`<div class="card"><div class="qhead">${hh(NEWS.title)}</div>`+
    list.map(x=>`<div class="wn-it"><div class="wn-e">${x.e}</div><div><b>${hh(x.t)}</b>${hh(x.d)}</div></div>`).join("")+
    `<div class="btns" style="margin-top:12px"><button class="btn main" id="wn-ok">知道了，开始练习 →</button></div></div>`;
  document.body.appendChild(o);
  document.getElementById("wn-ok").onclick=function(){
    S.newsSeen=NEWS.id;
    if(typeof save==="function") save();
    o.remove();
  };
}
setInterval(show,800);
})();
