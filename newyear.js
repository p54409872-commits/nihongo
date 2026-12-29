// newyear.js — 新年装饰：12/26～1/7 显示，之后自动消失，每年都能用
(function(){
  const now=new Date(),m=now.getMonth()+1,d=now.getDate();
  const before=m===12&&d>=26,after=m===1&&d<=7;
  if(!before&&!after) return;

  const year=now.getFullYear()+(before?1:0);
  const animal=["🐭","🐮","🐯","🐰","🐲","🐍","🐴","🐑","🐵","🐔","🐶","🐗"][(year-4)%12];
  const left=before?32-d:0;

  // [日语, 读音, 中文, 说明]
  const WORDS=before?[
    ["よいお年を","よいおとしを","祝你过个好年","年底最后一次见面、告别时说，1 月 1 日以后就不用了"],
    ["大晦日","おおみそか","除夕（12 月 31 日）","一年的最后一天"],
    ["年越しそば","としこしそば","跨年荞麦面","除夕晚上吃，祝愿长寿"],
    ["大掃除","おおそうじ","年末大扫除","迎接新年前把家里打扫干净"],

    ["除夜の鐘","じょやのかね","除夕夜的钟声","寺院在除夕夜敲钟，一般敲 108 下"]
  ]:[
    ["あけましておめでとうございます","あけましておめでとうございます","新年快乐","过了 1 月 1 日才说；对朋友可以说「あけましておめでとう」"],
    ["今年もよろしくお願いします","ことしもよろしくおねがいします","今年也请多关照","常接在新年快乐后面说"],
    ["初詣","はつもうで","新年第一次参拜","去神社或寺院祈愿"],
    ["お年玉","おとしだま","压岁钱","大人给孩子的"],
    ["おせち料理","おせちりょうり","日式年菜","新年时吃，每道菜都有好寓意"]
  ];

  document.head.insertAdjacentHTML("beforeend",`<style>
#ny-box{position:relative;overflow:hidden;background:linear-gradient(135deg,#a61e1e,#c8372d);color:#fff;border-radius:14px;padding:18px 16px 14px;margin:8px 0 14px;border:2px solid #e3b84d}
#ny-box .ny-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
#ny-box .ny-side{font-size:30px;line-height:1.2}
#ny-box .ny-mid{flex:1;text-align:center}
#ny-box .ny-hi{font-size:20px;font-weight:bold;color:#ffe9a8}
#ny-box .ny-sub{font-size:14px;margin-top:2px}

#ny-box .ny-words{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}
#ny-box button{font-family:inherit;cursor:pointer}
#ny-box .ny-w{background:#fff6e0;color:#8a1c1c;border:1px solid #e3b84d;border-radius:16px;padding:4px 12px;font-size:14px}
#ny-box .ny-w.on{background:#e3b84d;color:#5c1010;font-weight:bold}
#ny-info{background:#fff;color:#333;border-radius:10px;padding:8px 12px;margin-top:10px;font-size:14px}
#ny-info b{font-size:17px;color:#a61e1e}
#ny-sw{display:block;margin:10px auto 0;background:none;border:none;color:#ffe9a8;font-size:12px;text-decoration:underline}
.ny-fall{position:fixed;top:-30px;z-index:50;pointer-events:none;animation:nyfall linear forwards}
@keyframes nyfall{to{transform:translate(50px,108vh) rotate(300deg)}}
</style>`);

  const box=document.createElement("div");
  box.id="ny-box";
  box.innerHTML=`<div class="ny-top">
      <div class="ny-side">🎍</div>
      <div class="ny-mid">

        <div class="ny-hi">${before?`よいお年を！`:`あけましておめでとう！`}</div>
        <div class="ny-sub">${before?`离 ${year} 年还有 ${left} 天 ${animal}`:`${year} 年新年快乐 ${animal} 今年也一起加油`}</div>
      </div>
      <div class="ny-side">🎍</div>
    </div>
    <div class="ny-words">${WORDS.map((w,i)=>`<button type="button" class="ny-w" data-i="${i}">${w[0]}</button>`).join("")}</div>
    <div id="ny-info" hidden></div>
    <button type="button" id="ny-sw"></button>`;
  const title=document.getElementById("title");
  if(title) title.insertAdjacentElement("afterend",box);
  else document.body.prepend(box);

  // 点单词：显示读音和意思，并朗读
  box.querySelectorAll(".ny-w").forEach(b=>{
    b.onclick=function(){
      const w=WORDS[+b.dataset.i],info=document.getElementById("ny-info");

      box.querySelectorAll(".ny-w").forEach(x=>x.classList.toggle("on",x===b));
      info.innerHTML=`<b>${w[0]}</b>${w[0]!==w[1]?`（${w[1]}）`:""}<div>${w[2]}</div><div style="color:#777">${w[3]}</div>`;
      info.hidden=false;
      try{if(typeof speak==="function") speak(w[0]);}catch(e){console.error(e);}
    };
  });

  // 飘落的花瓣，可以关掉
  let on=true,timer=null;
  try{
    const saved=localStorage.getItem("nyFall");
    on=saved?saved!=="off":!matchMedia("(prefers-reduced-motion: reduce)").matches;
  }catch(e){}
  function petal(){
    if(document.hidden) return;
    const s=document.createElement("div");

    s.className="ny-fall";
    s.textContent=Math.random()<0.2?"✨":"🌸";
    s.style.left=Math.random()*95+"vw";
    s.style.fontSize=12+Math.random()*8+"px";
    s.style.opacity=0.45+Math.random()*0.3;
    const t=8+Math.random()*5;
    s.style.animationDuration=t+"s";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),t*1000);
  }
  function apply(){
    clearInterval(timer);timer=null;
    if(on) timer=setInterval(petal,1200);
    else document.querySelectorAll(".ny-fall").forEach(x=>x.remove());
    document.getElementById("ny-sw").textContent=on?"关掉飘落的花瓣":"打开飘落的花瓣";
  }

  document.getElementById("ny-sw").onclick=function(){
    on=!on;
    try{localStorage.setItem("nyFall",on?"on":"off");}catch(e){}
    apply();
  };
  apply();
})();
