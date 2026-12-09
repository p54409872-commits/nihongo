// xmas.js — 圣诞主题：配色、彩灯、雪花、倒计时（12/1～12/31，1/1 自动恢复原样）
(function(){
  const now=new Date(),m=now.getMonth()+1,d=now.getDate();
  if(m!==12) return;

  let snowOn=true;
  try{snowOn=localStorage.getItem("xmasSnow")!=="off";}catch(e){}

  document.head.insertAdjacentHTML("beforeend",`<style>
  /* 整体配色：只在 body.xmas 时生效，去掉这个 class 就恢复原样 */
  body.xmas{--pink:#c0392b;--pink-bg:#fdf0ee;--accent:#1f6b45;--gold-bg:#fff6e5;background-image:radial-gradient(rgba(192,57,43,.05) 1.5px,transparent 1.5px);background-size:22px 22px}
  body.xmas .btn.main{background:linear-gradient(180deg,#d64a3c,#b3262e);border-color:#9e1f27;color:#fff}
  body.xmas .btn.main:hover{filter:brightness(1.07)}
  body.xmas .btn:not(.main){border-color:#1f6b45}
  body.xmas #tabs .tab.on{background:#1f6b45;color:#fff;border-color:#1f6b45}
  body.xmas .box{border-color:#e9c6a3}
  body.xmas .qhead::after{content:" 🎄";font-size:.85em}
  body.xmas .celebrate{background:#fff6e5;border-left:4px solid #d4a017}
  body.xmas .ok-h::after{content:" 🎁"}
  body.xmas .pkbar div,body.xmas .barw div{background:repeating-linear-gradient(45deg,#c0392b 0 10px,#fff 10px 20px)!important}
  body.xmas .crown{color:#d4a017}

  .xbar{background:linear-gradient(90deg,#b3262e,#1f6b45);color:#fff;text-align:center;padding:8px 12px 4px;font-size:15px;border-radius:0 0 14px 14px;margin-bottom:10px}
  .xbar button{margin-left:10px;font-size:12px;padding:2px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.6);background:transparent;color:#fff;cursor:pointer}
  .xlights{display:flex;justify-content:center;gap:14px;margin-top:6px;height:14px}
  .xlights i{width:9px;height:12px;border-radius:50% 50% 45% 45%;display:block;animation:xblink 1.6s infinite}
  .xlights i:nth-child(4n+1){background:#ffd54a}
  .xlights i:nth-child(4n+2){background:#7fe08a;animation-delay:.4s}
  .xlights i:nth-child(4n+3){background:#7ec8ff;animation-delay:.8s}
  .xlights i:nth-child(4n){background:#ff8a80;animation-delay:1.2s}
  @keyframes xblink{50%{opacity:.25}}
  .xsnow{position:fixed;top:-20px;color:#fff;text-shadow:0 0 3px rgba(120,150,200,.8);pointer-events:none;z-index:40;animation:xfall linear forwards;opacity:.9}

  @keyframes xfall{to{transform:translateY(105vh) translateX(30px) rotate(200deg)}}
  @media (prefers-reduced-motion:reduce){.xsnow{display:none}.xlights i{animation:none}}
  </style>`);

  document.body.classList.add("xmas");

  let msg;
  if(d<25) msg=`🎄 メリークリスマス！圣诞节还有 <b>${25-d}</b> 天 🎁`;
  else if(d===25) msg=`🎅 メリークリスマス！今天是圣诞节！🎄`;
  else msg=`🎍 よいお年を！还有 <b>${32-d}</b> 天就是新年 ✨`;

  const bar=document.createElement("div");
  bar.className="xbar";
  bar.innerHTML=msg+`<button id="xsnowbtn">${snowOn?"❄️ 关掉雪花":"❄️ 打开雪花"}</button>`+
    `<div class="xlights">${"<i></i>".repeat(14)}</div>`;
  document.body.insertBefore(bar,document.body.firstChild);

  let timer=null;
  function flake(){
    if(document.hidden) return;
    const s=document.createElement("span");
    s.className="xsnow";
    s.textContent=Math.random()<0.15?"✨":"❄";
    s.style.left=(Math.random()*100)+"vw";
    s.style.fontSize=(10+Math.random()*12)+"px";
    const t=7+Math.random()*6;
    s.style.animationDuration=t+"s";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),t*1000+200);
  }
  function start(){if(!timer) timer=setInterval(flake,700);}
  function stop(){clearInterval(timer);timer=null;document.querySelectorAll(".xsnow").forEach(x=>x.remove());}

  if(snowOn) start();

  document.getElementById("xsnowbtn").onclick=function(){
    snowOn=!snowOn;
    try{localStorage.setItem("xmasSnow",snowOn?"on":"off");}catch(e){}
    this.textContent=snowOn?"❄️ 关掉雪花":"❄️ 打开雪花";
    snowOn?start():stop();
  };
})();
