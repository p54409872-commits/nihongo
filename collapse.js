// collapse.js — 让「熟练度」「每日战绩」可以点标题收起／展开（默认收起，记住选择）
(function(){
function isOpen(k){try{return localStorage.getItem("cz-"+k)==="open";}catch(e){return false;}}
function setOpen(k,v){try{localStorage.setItem("cz-"+k,v?"open":"closed");}catch(e){}}

document.head.insertAdjacentHTML("beforeend",`<style>
.cz-h{cursor:pointer;user-select:none}
.cz-h::before{content:"▾ ";color:var(--accent)}
.cz-h.cz-c::before{content:"▸ "}
.cz-h::after{content:"（点一下展开）";font-size:12px;color:#999;font-weight:normal}
.cz-h:not(.cz-c)::after{content:"（点一下收起）"}
.cz-hide{display:none!important}
</style>`);

// 一整张卡片：只留标题，其余收起
function card(c,k){
  if(!c) return;
  const h=c.querySelector("h3, .qhead, b");if(!h) return;
  h.classList.add("cz-h");h.dataset.cz=k;
  const open=isOpen(k);
  h.classList.toggle("cz-c",!open);
  Array.prototype.forEach.call(c.children,el=>{if(!el.contains(h)) el.classList.toggle("cz-hide",!open);});
}
// 卡片里的一段：从这个标题到下一个标题之前
function part(h,k,stop){
  if(!h) return;
  h.classList.add("cz-h");h.dataset.cz=k;
  const open=isOpen(k);
  h.classList.toggle("cz-c",!open);
  let el=h.nextElementSibling;
  while(el&&el.tagName!=="H3"&&!(stop&&el.matches(stop))){el.classList.toggle("cz-hide",!open);el=el.nextElementSibling;}
}


function run(){
  // 熟练度
  const m=document.getElementById("mastery")||Array.prototype.find.call(document.querySelectorAll(".card"),c=>{const h=c.querySelector("h3, .qhead");return h&&/熟练度/.test(h.textContent);});
  card(m,"mastery");
    // 打卡记录
  const cal=document.getElementById("cal")||Array.prototype.find.call(document.querySelectorAll(".card"),c=>{const h=c.querySelector("h3, .qhead");return h&&/打卡记录/.test(h.textContent);});
  card(cal,"cal");
  // 每日战绩（在今日PK里）
  const pk=document.getElementById("pk");
  if(pk){
    const h=Array.prototype.find.call(pk.querySelectorAll("h3"),x=>/每日战绩/.test(x.textContent));
    part(h,"pkhist",".mk-box");
  }
}

document.addEventListener("click",function(e){
  const h=e.target.closest&&e.target.closest(".cz-h");if(!h) return;
  setOpen(h.dataset.cz,!isOpen(h.dataset.cz));run();
});
setInterval(run,500);
})();
