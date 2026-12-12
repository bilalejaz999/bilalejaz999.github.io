// Shared card designs + 3D card builder (copied from the Shopify theme)
var NCT_DESIGNS=[
  {name:'Onyx',         cat:'Professional', tc:'#ffffff', bg:'linear-gradient(90deg,rgba(58,222,150,.15),transparent 32%),repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 1px,transparent 1px 9px),linear-gradient(135deg,#26262a,#0b0b0d)'},
  {name:'Sakura Dusk',  cat:'Anime',        tc:'#4a2a26', light:true, bg:'radial-gradient(1.6px 1.6px at 22% 28%,#fff,transparent),radial-gradient(1.6px 1.6px at 64% 22%,#fff,transparent),radial-gradient(1.6px 1.6px at 80% 50%,#fff,transparent),radial-gradient(circle at 78% 26%,rgba(255,247,224,.9) 0 7%,transparent 8%),linear-gradient(165deg,#ffe0c2,#ff9bb0 45%,#ff7fae 78%,#c98bd6)'},
  {name:'Steel',        cat:'Professional', tc:'#f0f2f4', bg:'linear-gradient(120deg,rgba(255,255,255,.16),transparent 42%),repeating-linear-gradient(100deg,#3b3e44 0 2px,#2a2d32 2px 4px)'},
  {name:'Neon Tokyo',   cat:'Anime',        tc:'#ffffff', bg:'linear-gradient(0deg,rgba(10,10,18,.96) 0 20%,transparent 40%),radial-gradient(60% 80% at 18% 32%,rgba(255,60,160,.5),transparent 60%),radial-gradient(60% 80% at 86% 18%,rgba(40,200,255,.45),transparent 60%),linear-gradient(180deg,#160d24,#0a0a12)'},
  {name:'Ivory',        cat:'Professional', tc:'#2a2a26', light:true, bg:'linear-gradient(135deg,#fdfdfb,#e6e6df)'},
  {name:'Vaporwave',    cat:'Anime',        tc:'#ffffff', bg:'repeating-linear-gradient(0deg,transparent 0 16px,rgba(255,255,255,.10) 16px 17px),radial-gradient(circle at 50% 70%,#ffd36e 0 9%,rgba(255,142,216,0) 10%),radial-gradient(circle at 50% 70%,#ff8ad8 0 16%,rgba(255,138,216,0) 17%),linear-gradient(180deg,#3a1d6e,#7b2ff7 42%,#ff6ec7 78%,#ffd36e)'},
  {name:'Navy',         cat:'Professional', tc:'#eaf0fb', bg:'radial-gradient(60% 70% at 82% 16%,rgba(120,160,230,.28),transparent 60%),linear-gradient(135deg,#27406e,#0e1b33)'},
  {name:'Aurora',       cat:'Abstract',     tc:'#eaf4ff', bg:'linear-gradient(115deg,rgba(60,255,180,0) 18%,rgba(60,255,180,.5) 40%,rgba(120,90,255,.55) 60%,rgba(56,200,255,0) 82%),linear-gradient(180deg,#06121f,#0a1c33)'},
  {name:'Prism',        cat:'Abstract',     tc:'#ffffff', bg:'linear-gradient(135deg,rgba(0,0,0,.22),transparent 60%),conic-gradient(from 210deg at 52% 48%,#ff8ad8,#7c5cff,#38e8ff,#5cff9d,#ffd36e,#ff8ad8)'},
  {name:'Cyber Circuit',cat:'Abstract',     tc:'#d6fff4', bg:'repeating-linear-gradient(90deg,rgba(0,255,200,.07) 0 1px,transparent 1px 24px),repeating-linear-gradient(0deg,rgba(0,255,200,.07) 0 1px,transparent 1px 24px),radial-gradient(70% 70% at 28% 30%,rgba(0,255,200,.28),transparent 60%),linear-gradient(135deg,#06231f,#03100f)'},
  {name:'Forest',       cat:'Natural',      tc:'#15301f', light:true, bg:'radial-gradient(circle at 78% 22%,rgba(255,250,230,.9) 0 6%,transparent 7%),linear-gradient(180deg,#cfe9c6,#86c08a 45%,#3f7d54 75%,#235c3e)'},
  {name:'Sunset',       cat:'Natural',      tc:'#ffffff', bg:'radial-gradient(circle at 70% 30%,#fff0c4 0 7%,transparent 8%),linear-gradient(180deg,#ffd29a,#ff8c8c 38%,#b86bd0 72%,#3b2a6e)'}
];

// Real card designs (images currently served from Shopify's CDN; move into images/ before closing Shopify)
var NCT_CUSTOM=[
  {name:'MLK Natural',  img:'https://cdn.shopify.com/s/files/1/0988/8494/4191/files/Flo-Campaign-Business-Card-Back.jpg?v=1791294514&width=800', light:false},
  {name:'Flo Campaign', img:'https://cdn.shopify.com/s/files/1/0988/8494/4191/files/Salts-Everest-Business-Card-Front.jpg?v=1791294514&width=800', light:false},
  {name:'Border Nexus', img:'https://cdn.shopify.com/s/files/1/0988/8494/4191/files/MLK-Natural-Business-Card-Front.jpg?v=1791294514&width=800', light:false},
  {name:'Salts Everest',img:'https://cdn.shopify.com/s/files/1/0988/8494/4191/files/Border-Nexus-Card-front.jpg?v=1791294514&width=800', light:true}
];

function nctMakeCard(d){
  var T=9;
  var light=!!d.light;
  var eD=light?'#dcdcd6':'#1e1e1e';
  var eS=light?'#c6c6c0':'#161616';
  var bk=light?'#cfcfc8':'#0d0d0d';
  var bd=light?'rgba(0,0,0,0.12)':'rgba(255,255,255,0.10)';
  var tc=d.tc;

  var wrap=document.createElement('div');
  wrap.style.cssText='width:292px;height:183px;flex-shrink:0;position:relative;transform-style:preserve-3d';

  var back=document.createElement('div');
  back.style.cssText='position:absolute;inset:0;border-radius:14px;background:'+bk;
  wrap.appendChild(back);

  var eTop=document.createElement('div');
  eTop.style.cssText='position:absolute;top:0;left:0;width:292px;height:'+T+'px;background:'+eD+';transform-origin:center top;transform:rotateX(90deg)';
  wrap.appendChild(eTop);

  var eBot=document.createElement('div');
  eBot.style.cssText='position:absolute;bottom:0;left:0;width:292px;height:'+T+'px;background:'+eS+';transform-origin:center bottom;transform:rotateX(-90deg)';
  wrap.appendChild(eBot);

  var eLft=document.createElement('div');
  eLft.style.cssText='position:absolute;top:0;left:0;width:'+T+'px;height:183px;background:'+eS+';transform-origin:left center;transform:rotateY(-90deg)';
  wrap.appendChild(eLft);

  var eRgt=document.createElement('div');
  eRgt.style.cssText='position:absolute;top:0;right:0;width:'+T+'px;height:183px;background:'+eD+';transform-origin:right center;transform:rotateY(90deg)';
  wrap.appendChild(eRgt);

  var o=document.createElement('div');
  var face=d.img ? 'url("'+d.img+'") center/cover no-repeat,'+bk : d.bg;
  o.style.cssText='position:absolute;inset:0;border-radius:14px;background:'+face+';border:1px solid '+bd+';overflow:hidden;transform:translateZ('+T+'px);backface-visibility:hidden;box-shadow:0 16px 48px rgba(0,0,0,0.7),0 4px 16px rgba(0,0,0,0.5)';
  if(d.img){ o.setAttribute('role','img'); o.setAttribute('aria-label',d.name+' card design'); }
  var shine=document.createElement('div');
  shine.style.cssText='position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,'+(d.img?'0.10':'0.06')+'),transparent);pointer-events:none';
  o.appendChild(shine);

  if(!d.img){
    var inn=document.createElement('div');
    inn.style.cssText='padding:18px 20px;height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative';
    inn.innerHTML=
      '<div style="display:flex;align-items:center;justify-content:space-between">'+
        '<span style="font-family:Poppins,sans-serif;font-weight:700;font-size:15px;line-height:1;color:'+tc+'">nectechh</span>'+
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="'+tc+'" stroke-width="1.7" stroke-linecap="round" style="opacity:.9;flex-shrink:0"><path d="M6 4a13 13 0 0 1 0 16"/><path d="M10 7a8 8 0 0 1 0 10"/><path d="M14 9.5a4 4 0 0 1 0 5"/></svg>'+
      '</div>'+
      '<div>'+
        '<div style="font-family:Poppins,sans-serif;font-weight:700;font-size:15px;line-height:1.2;color:'+tc+'">'+d.name+'</div>'+
        '<div style="font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;opacity:.75;margin-top:3px;color:'+tc+'">'+d.cat+'</div>'+
      '</div>';
    o.appendChild(inn);
  }
  wrap.appendChild(o);
  return wrap;
}

// Card belt (top section): built-in designs with the real designs spread between them
(function(){
  var CARD_W=292, GAP=40, SEC_PER_CARD_L=5, SEC_PER_CARD_R=4.33;
  var all=NCT_DESIGNS.slice(), custom=NCT_CUSTOM;
  var gap=all.length/custom.length;
  for(var i=custom.length-1;i>=0;i--){ all.splice(Math.round(i*gap)+1,0,custom[i]); }
  var r1=[], r2=[];
  for(var j=0;j<all.length;j++){ (j%2?r2:r1).push(all[j]); }
  function buildRow(id,list,secPerCard){
    var row=document.getElementById(id);
    if(!row||!list.length) return;
    var setW=list.length*(CARD_W+GAP);
    var copies=Math.max(2, 2*Math.ceil(2400/setW));
    for(var c=0;c<copies;c++){ for(var i=0;i<list.length;i++){ row.appendChild(nctMakeCard(list[i])); } }
    row.style.animationDuration=(list.length*copies/2*secPerCard)+'s';
  }
  buildRow('nctbeltRow1', r1, SEC_PER_CARD_L);
  buildRow('nctbeltRow2', r2, SEC_PER_CARD_R);
})();

// Conveyor (inside the landing): 12 built-in designs, two rows
(function(){
  function buildRow(id,list){
    var row=document.getElementById(id);
    if(!row) return;
    for(var c=0;c<2;c++){ for(var i=0;i<list.length;i++){ row.appendChild(nctMakeCard(list[i])); } }
  }
  buildRow('row1', NCT_DESIGNS.slice(0,6));
  buildRow('row2', NCT_DESIGNS.slice(6,12));
})();
