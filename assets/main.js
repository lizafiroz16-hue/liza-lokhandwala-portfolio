(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* lilies and HR line motifs, drawn as inline SVG */
function lilyFlower(x,y,s,r,tone){
  var petals="";
  for(var i=0;i<6;i++){
    petals+='<path d="M0 0 C 34 -52 34 -118 0 -168 C -34 -118 -34 -52 0 0" fill="url(#petalGrad)" stroke="rgba(124,58,237,.38)" stroke-width="2" transform="rotate('+(i*60)+')"/>';
  }
  var stamens="";
  for(var j=-2;j<=2;j++){
    stamens+='<path d="M0 0 Q '+(j*16)+' -52 '+(j*24)+' -88" fill="none" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/><circle cx="'+(j*24)+'" cy="-92" r="7" fill="#F59E0B"/>';
  }
  return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')" opacity="'+tone+'">'+petals+
    '<circle r="20" fill="#EDE9FE"/>'+stamens+'</g>';
}
function lilyCluster(){
  return '<svg viewBox="0 0 640 640" width="100%" height="100%" aria-hidden="true"><defs>'+
   '<linearGradient id="petalGrad" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#E9D5FF"/><stop offset="1" stop-color="#A855F7"/></linearGradient>'+
   '<linearGradient id="leafGrad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#C4B5FD"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs>'+
   '<path d="M330 640 C 320 500 300 420 268 330" fill="none" stroke="#8B5CF6" stroke-width="9" stroke-linecap="round"/>'+
   '<path d="M360 640 C 380 520 420 450 468 392" fill="none" stroke="#A78BFA" stroke-width="8" stroke-linecap="round"/>'+
   '<path d="M322 560 C 220 520 150 540 92 612 C 190 632 272 618 322 560" fill="url(#leafGrad)" opacity=".55"/>'+
   '<path d="M368 586 C 452 540 528 548 592 606 C 500 640 420 632 368 586" fill="url(#leafGrad)" opacity=".45"/>'+
   lilyFlower(268,300,1.35,-8,.96)+lilyFlower(472,372,.92,16,.9)+lilyFlower(150,452,.66,-26,.82)+
   '<path d="M520 250 C 548 196 548 150 520 108 C 492 150 492 196 520 250" fill="url(#petalGrad)" stroke="rgba(124,58,237,.4)" stroke-width="2"/>'+
   '<path d="M520 250 C 512 330 500 392 472 440" fill="none" stroke="#8B5CF6" stroke-width="7" stroke-linecap="round"/></svg>';
}
var lilyField=document.querySelector(".lily-field");
if(lilyField){
  lilyField.innerHTML='<div class="lily-cluster main">'+lilyCluster()+'</div><div class="lily-cluster small">'+lilyCluster()+'</div>';
  var rain=document.createElement("div"); rain.className="petal-rain"; rain.setAttribute("aria-hidden","true");
  document.body.appendChild(rain);
  var petalCount = window.innerWidth < 760 ? 16 : 24;
  for(var pi=0;pi<petalCount;pi++){
    var petal=document.createElement("span"); petal.className="falling-petal";
    var sz=12+((pi*7)%18);
    petal.style.left=((pi*47)%100)+"%";
    petal.style.width=sz+"px"; petal.style.height=Math.round(sz*1.55)+"px";
    petal.style.opacity=(0.72+((pi*13)%28)/100).toFixed(2);
    petal.style.animationDelay=(-pi*1.37)+"s";
    petal.style.animationDuration=(11+((pi*29)%90)/10)+"s";
    petal.style.setProperty("--sway",((pi%2?1:-1)*(28+(pi*11)%46))+"px");
    petal.style.setProperty("--spin",((pi%2?1:-1)*(220+(pi*37)%260))+"deg");
    rain.appendChild(petal);
  }
}
var finaleLilies=document.querySelector(".finale-lilies");
if(finaleLilies){
  finaleLilies.innerHTML='<div class="lily-cluster" style="width:72vmin;height:72vmin;right:-16vmin;top:-8vh">'+lilyCluster()+'</div>'+
   '<div class="lily-cluster" style="width:48vmin;height:48vmin;left:-14vmin;bottom:-10vh;transform:scaleX(-1)">'+lilyCluster()+'</div>';
}
var hrField=document.querySelector(".hr-field");
if(hrField){
  var person=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M'+(x-20)+' '+(y+42)+' C '+(x-18)+' '+(y+20)+' '+(x+18)+' '+(y+20)+' '+(x+20)+' '+(y+42)+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';};
  hrField.innerHTML=
   '<div class="hr-motif hr-org"><svg viewBox="0 0 220 150"><path d="M110 52 V78 M40 78 H180 M40 78 V96 M110 78 V96 M180 78 V96" stroke="currentColor" stroke-width="3" fill="none"/>'+person(110,26)+person(40,112)+person(110,112)+person(180,112)+'</svg></div>'+
   '<div class="hr-motif hr-funnel"><svg viewBox="0 0 140 150"><path d="M8 14 H132 L86 78 V128 L54 144 V78 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M28 44 H112 M46 68 H94" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></div>'+
   '<div class="hr-motif hr-check"><svg viewBox="0 0 150 160"><rect x="18" y="10" width="114" height="140" rx="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M38 48 l10 10 l18 -20 M38 88 l10 10 l18 -20 M38 128 l10 10 l18 -20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M82 50 H112 M82 90 H112 M82 130 H104" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></div>'+
   '<div class="hr-motif hr-growth"><svg viewBox="0 0 200 140"><path d="M14 126 H190 M14 126 V12" stroke="currentColor" stroke-width="3" fill="none"/><path d="M28 108 L72 78 L104 92 L150 42 L182 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 20 H184 V46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'+
   '<div class="hr-motif hr-calendar"><svg viewBox="0 0 140 140"><rect x="12" y="24" width="116" height="104" rx="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 56 H128 M42 12 V36 M98 12 V36" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="82" r="6" fill="currentColor"/><circle cx="70" cy="82" r="6" fill="currentColor"/><circle cx="98" cy="82" r="6" fill="currentColor"/><circle cx="42" cy="106" r="6" fill="currentColor"/><circle cx="70" cy="106" r="6" fill="currentColor"/></svg></div>';
}


/* ============================================================
   LINKEDIN RECOMMENDATIONS
   Real received recommendations, fetched read only.
   Home scene 12 renders the entry marked featured.
   Systems renders every entry. Principles stay as fallback
   in the markup if this list is ever emptied.
   Fields: quote, excerpt, name, role, relation, date
   ============================================================ */
var RECOMMENDATIONS = [
  {
    name: "Munaf Molvi",
    role: "Supply Chain Manager",
    relation: "Mentor",
    date: "October 2026",
    featured: true,
    excerpt: "She balances process rigor with genuine empathy, making her a strong bridge between management and employees. Liza takes feedback remarkably well, learns fast, and consistently delivers solid results.",
    quote: "Having mentored Liza, I have seen firsthand how grounded and effective she is in her role. She balances process rigor with genuine empathy, making her a strong bridge between management and employees. Liza takes feedback remarkably well, learns fast, and consistently delivers solid results without needing hand holding. Highly recommended for any team seeking a sharp, trustworthy professional."
  },
  {
    name: "Sheikh Jeelani",
    role: "Strategic HR Leader",
    relation: "Managed Liza directly",
    date: "May 2026",
    excerpt: "She consistently demonstrated strong communication skills, a positive attitude, and the ability to handle responsibilities efficiently. Her commitment towards achieving goals and supporting the team makes her a valuable asset to any organization.",
    quote: "I had the pleasure of working with Liza and found her to be highly professional, dedicated, and result oriented in her work. She consistently demonstrated strong communication skills, a positive attitude, and the ability to handle responsibilities efficiently. Her commitment towards achieving goals and supporting the team makes her a valuable asset to any organization. I truly appreciate her sincerity and work ethic, and I wish her continued success in her professional journey."
  },
  {
    name: "Saiyad Sadik Ali",
    role: "Assistant Manager Purchase",
    relation: "Worked with Liza in different groups",
    date: "October 2026",
    excerpt: "Their strong communication, people skills, and excellent coordination make them a valuable team member. I truly appreciate their positive attitude and commitment to their work.",
    quote: "I had the pleasure of working with Liza and found them to be a highly professional and dependable HR and Admin colleague. Their strong communication, people skills, and excellent coordination make them a valuable team member. I truly appreciate their positive attitude and commitment to their work. I highly recommend Liza for future opportunities."
  }
];

function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

/* Home scene 12 featured recommendation */
var slot = document.getElementById("recommendationSlot");
if(slot && RECOMMENDATIONS.length){
  var f = RECOMMENDATIONS.filter(function(r){return r.featured;})[0] || RECOMMENDATIONS[0];
  slot.innerHTML =
    '<figure class="recommendation">' +
    '<blockquote>&ldquo;' + esc(f.excerpt) + '&rdquo;</blockquote>' +
    '<figcaption>' + esc(f.name) + '<br>' + esc(f.role) + ' &middot; ' + esc(f.relation) + ' &middot; ' + esc(f.date) + '</figcaption>' +
    '</figure>';
}

/* Systems recommendations list */
var sysSlot = document.getElementById("systemsRecommendations");
if(sysSlot && RECOMMENDATIONS.length){
  sysSlot.innerHTML = RECOMMENDATIONS.map(function(r,i){
    var n = ("0" + (i+1)).slice(-2);
    return '<article class="row reveal in" style="grid-template-columns:64px 1fr">' +
      '<span class="no">' + n + '</span>' +
      '<div><h3 style="font-size:clamp(24px,3.6vw,48px)">' + esc(r.name) + '</h3>' +
      '<p class="micro" style="margin:12px 0 16px;color:var(--purple-deep)">' + esc(r.role) + ' &middot; ' + esc(r.relation) + ' &middot; ' + esc(r.date) + '</p>' +
      '<p style="font-size:clamp(17px,2vw,22px);color:var(--ink-dim);max-width:44em">&ldquo;' + esc(r.quote) + '&rdquo;</p></div></article>';
  }).join("");
}

/* portrait images */
if(window.PORTRAIT){
  document.documentElement.style.setProperty("--portrait-url", 'url("' + window.PORTRAIT + '")');
  document.querySelectorAll("[data-portrait]").forEach(function(img){ img.src = window.PORTRAIT; });
}

/* photo slots from assets/photos.js, portrait and gradients stay as fallback */
if(window.PHOTOS){
  if(window.PHOTOS.hero){
    document.documentElement.style.setProperty("--portrait-url", 'url("' + window.PHOTOS.hero + '")');
  }
  document.querySelectorAll("[data-photo]").forEach(function(el){
    var src = window.PHOTOS[el.getAttribute("data-photo")];
    if(src && el.tagName === "IMG") el.src = src;
  });
  document.querySelectorAll("[data-thumb]").forEach(function(el){
    var parts = el.getAttribute("data-thumb").split(":");
    var list = window.PHOTOS.folders && window.PHOTOS.folders[parts[0]];
    var src = list && list[parseInt(parts[1],10)];
    if(src){
      el.style.backgroundImage = 'linear-gradient(rgba(124,58,237,.18),rgba(76,29,149,.42)),url("' + src + '")';
      el.style.backgroundSize = "cover";
      el.style.backgroundPosition = "center";
    }
  });
}

/* reveal on scroll */
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){
      e.target.classList.add("in");
      e.target.querySelectorAll(".culture-list li").forEach(function(li,i){
        setTimeout(function(){ li.classList.add("in"); }, reduced ? 0 : i * 260);
      });
    }
  });
},{threshold:.06,rootMargin:"0px 0px 18% 0px"});
document.querySelectorAll(".reveal,.line-mask").forEach(function(el){ io.observe(el); });

/* hero cycling word */
var track = document.querySelector(".cycle-track");
if(track && !reduced){
  var words = track.children.length - 1, idx = 0;
  setInterval(function(){
    idx++;
    track.style.filter = "blur(10px)";
    track.style.transform = "translateY(-" + (idx * 1.02) + "em)";
    setTimeout(function(){ track.style.filter = "blur(0)"; }, 360);
    if(idx >= words){
      setTimeout(function(){
        track.style.transition = "none";
        idx = 0;
        track.style.transform = "translateY(0)";
        requestAnimationFrame(function(){ requestAnimationFrame(function(){ track.style.transition = ""; }); });
      }, 760);
    }
  }, 2400);
}

/* waveform bars */
var waveEl = document.getElementById("wave");
if(waveEl && !waveEl.children.length){
  for(var wi=0; wi<48; wi++){ waveEl.appendChild(document.createElement("i")); }
}

/* elliptical audience orbit */
var orbitStage = null; /* purple4 static audience grid */
if(orbitStage){
  var orbitCards = Array.prototype.slice.call(orbitStage.querySelectorAll(".orbit-card"));
  var baseAngles = orbitCards.map(function(c){ return parseFloat(c.style.getPropertyValue("--a")) || 0; });
  function placeOrbit(t){
    var w = orbitStage.offsetWidth, h = orbitStage.offsetHeight;
    var rx = w * .38, ry = h * .37;
    orbitCards.forEach(function(card,i){
      var a = (baseAngles[i] + t) * Math.PI / 180;
      var x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      var tilt = Math.sin(a) * 5;
      card.style.transform = "translate(-50%,-50%) translate(" + x + "px," + y + "px) rotate(" + tilt + "deg)";
      card.style.zIndex = 2;
    });
  }
  if(reduced){ placeOrbit(0); }
  else {
    var orbitStart = performance.now();
    (function orbitLoop(now){
      placeOrbit(((now - orbitStart) / 42000) * 360);
      requestAnimationFrame(orbitLoop);
    })(orbitStart);
  }
  window.addEventListener("resize", function(){ if(reduced) placeOrbit(0); });
}

/* pinned scenes with damped progress */
var pins = [];
document.querySelectorAll("[data-pin]").forEach(function(wrap){
  pins.push({wrap:wrap, kind:wrap.getAttribute("data-pin"), cur:0, target:0});
});
function pinProgress(wrap){
  var r = wrap.getBoundingClientRect();
  var total = wrap.offsetHeight - window.innerHeight;
  if(total <= 0) return 0;
  return Math.min(1, Math.max(0, -r.top / total));
}
var creditsTrack = document.querySelector(".credits-track");
var creditItems = creditsTrack ? Array.prototype.slice.call(creditsTrack.children) : [];
var creditCounter = document.getElementById("creditCounter");
var creditRail = document.getElementById("creditRail");
var phoneSteps = Array.prototype.slice.call(document.querySelectorAll(".phone-step"));
var phoneDots = Array.prototype.slice.call(document.querySelectorAll(".phone-dots i"));
var phoneCounter = document.getElementById("phoneCounter");
var playhead = document.getElementById("playhead");
var filmstrip = document.getElementById("filmstrip");
var monitorTc = document.getElementById("monitorTc");
var waveBars = Array.prototype.slice.call(document.querySelectorAll(".wave i"));

function pad(n){ return ("0"+n).slice(-2); }
function applyPin(p){
  var prog = p.cur;
  if(p.kind === "credits" && creditItems.length){
    var idx = Math.round(prog * (creditItems.length - 1));
    var itemH = creditItems[0].offsetHeight;
    var winH = creditsTrack.parentElement.offsetHeight;
    var y = winH/2 - itemH/2 - prog * (creditItems.length - 1) * itemH;
    creditsTrack.style.transform = "translateY(" + y + "px)";
    creditItems.forEach(function(el,i){
      el.classList.toggle("active", i === idx);
      el.classList.toggle("near", Math.abs(i - idx) === 1);
    });
    if(creditCounter) creditCounter.textContent = pad(idx+1) + " / " + pad(creditItems.length);
    if(creditRail) creditRail.style.width = (prog*100) + "%";
  }
  if(p.kind === "phone" && phoneSteps.length){
    var pi = Math.min(phoneSteps.length-1, Math.floor(prog * phoneSteps.length));
    phoneSteps.forEach(function(el,i){ el.classList.toggle("active", i === pi); });
    phoneDots.forEach(function(el,i){ el.classList.toggle("on", i <= pi); });
    if(phoneCounter) phoneCounter.textContent = pad(pi+1) + "/" + pad(phoneSteps.length);
  }
  if(p.kind === "monitor"){
    if(playhead) playhead.style.left = (8 + prog*84) + "%";
    if(filmstrip) filmstrip.style.transform = "translateX(" + (-prog*2.5) + "%)";
    var secs = prog * 30, fr = Math.floor((secs % 1) * 24);
    if(monitorTc) monitorTc.textContent = "00:00:" + pad(Math.floor(secs)) + ":" + pad(fr);
    waveBars.forEach(function(bar,i){
      var h = 8 + Math.abs(Math.sin(i*.55 + prog*14)) * 46 + Math.abs(Math.sin(i*1.7)) * 10;
      bar.style.height = h + "px";
      bar.style.opacity = (i / waveBars.length) <= prog ? "1" : ".35";
    });
  }
}
if(false && pins.length && !reduced){ /* purple4 normal flow, no pinned scrub */
  (function loop(){
    pins.forEach(function(p){
      p.target = pinProgress(p.wrap);
      p.cur += (p.target - p.cur) * .085;
      if(Math.abs(p.target - p.cur) < .0004) p.cur = p.target;
      applyPin(p);
    });
    requestAnimationFrame(loop);
  })();
} else {
  pins.forEach(function(p){ p.cur = 0; applyPin(p); });
  if(creditItems.length && creditCounter) creditCounter.textContent = "01 / " + pad(creditItems.length);
}

/* selected work background swap */
var workScene = document.getElementById("selectedWork");
var workBg = document.getElementById("workBg");
if(workScene && workBg){
  var washes = [
    "radial-gradient(60vmax 42vmax at 85% 18%,rgba(221,204,250,.75),transparent 65%)",
    "radial-gradient(55vmax 40vmax at 12% 80%,rgba(233,213,255,.8),transparent 65%)",
    "radial-gradient(64vmax 44vmax at 50% 0%,rgba(196,181,253,.65),transparent 68%)",
    "radial-gradient(58vmax 42vmax at 92% 85%,rgba(221,204,250,.7),transparent 65%)",
    "radial-gradient(52vmax 38vmax at 8% 22%,rgba(243,234,251,.9),transparent 65%)"
  ];
  workScene.querySelectorAll(".row").forEach(function(row,i){
    function swap(){ workBg.style.background = washes[i % washes.length]; }
    row.addEventListener("mouseenter", swap);
    row.addEventListener("focus", swap);
  });
}

/* live clocks, Gandhinagar and Ahmedabad */
var clockEls = document.querySelectorAll("[data-clock]");
if(clockEls.length){
  var fmt = new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false,timeZone:"Asia/Kolkata"});
  function tick(){ var t = fmt.format(new Date()); clockEls.forEach(function(el){ el.textContent = t; }); }
  tick(); setInterval(tick, 1000);
}
if(reduced){ document.querySelectorAll("svg").forEach(function(s){ if(s.pauseAnimations) s.pauseAnimations(); }); }

/* countdown leader */
var countStage = document.getElementById("countdownStage");
if(countStage){
  var num = countStage.querySelector(".count-num");
  var sweep = countStage.querySelector(".sweep");
  var running = false;
  function runCount(){
    if(running) return; running = true;
    if(reduced){ num.textContent = "BEGIN"; num.classList.add("settled"); running = false; return; }
    var seq = ["3","2","1"], i = 0;
    num.classList.remove("settled");
    function step(){
      if(i >= seq.length){
        num.textContent = "BEGIN"; num.classList.add("settled"); running = false; return;
      }
      num.textContent = seq[i];
      if(sweep){
        sweep.style.transition = "none"; sweep.style.transform = "rotate(0deg)";
        requestAnimationFrame(function(){
          sweep.style.transition = "transform .68s linear";
          sweep.style.transform = "rotate(360deg)";
        });
      }
      i++; setTimeout(step, 720);
    }
    step();
  }
  new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting) runCount(); });
  },{threshold:.45}).observe(countStage);
}

/* work page folder filter */
var folders = document.querySelectorAll(".folder");
if(folders.length){
  var rows = document.querySelectorAll("[data-cat]");
  var note = document.getElementById("filterNote");
  folders.forEach(function(folder){
    folder.addEventListener("click", function(){
      var f = folder.getAttribute("data-filter");
      folders.forEach(function(x){ x.classList.toggle("active", x === folder); x.setAttribute("aria-pressed", x === folder ? "true" : "false"); });
      var shown = 0;
      rows.forEach(function(row){
        var show = f === "all" || row.getAttribute("data-cat") === f;
        row.hidden = !show; if(show) shown++;
      });
      if(note) note.textContent = "Showing " + pad(shown) + " / " + pad(rows.length);
    });
  });
}


/* purple4 counters in normal flow */
(function(){
  function watch(items, fn){
    if(!items.length) return;
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)fn(items.indexOf(e.target));});},{rootMargin:"-42% 0px -42% 0px"});
    items.forEach(function(el){ob.observe(el);});
  }
  watch(creditItems,function(i){
    creditItems.forEach(function(el,j){el.classList.toggle("active",j===i);});
    if(creditCounter)creditCounter.textContent=pad(i+1)+" / "+pad(creditItems.length);
    if(creditRail)creditRail.style.width=((i+1)/creditItems.length*100)+"%";
  });
  watch(phoneSteps,function(i){
    if(phoneCounter)phoneCounter.textContent=pad(i+1)+"/"+pad(phoneSteps.length);
  });
  if(monitorTc)monitorTc.textContent="00:00:30:00";
  waveBars.forEach(function(bar,i){bar.style.height=(10+Math.abs(Math.sin(i*.55))*30)+"px";bar.style.opacity="1";});
})();

/* contact sheet lilies */
var sheetLilies = document.getElementById("contactLilies");
if(sheetLilies){
  sheetLilies.innerHTML = '<div class="lily-cluster" style="width:62vmin;height:62vmin;right:-22vmin;top:-12vh">' + lilyCluster() + '</div>' +
    '<div class="lily-cluster" style="width:44vmin;height:44vmin;left:-18vmin;bottom:-8vh;transform:scaleX(-1)">' + lilyCluster() + '</div>';
  var sheetRain=document.createElement("div"); sheetRain.className="petal-rain sheet-rain"; sheetRain.setAttribute("aria-hidden","true");
  for(var si=0;si<12;si++){
    var sp=document.createElement("span"); sp.className="falling-petal";
    var ssz=11+((si*6)%15);
    sp.style.left=((si*53)%100)+"%"; sp.style.width=ssz+"px"; sp.style.height=Math.round(ssz*1.55)+"px";
    sp.style.opacity=(0.55+((si*17)%40)/100).toFixed(2);
    sp.style.animationDelay=(-si*1.53)+"s"; sp.style.animationDuration=(10+((si*31)%80)/10)+"s";
    sp.style.setProperty("--sway",((si%2?1:-1)*(20+(si*9)%34))+"px");
    sp.style.setProperty("--spin",((si%2?1:-1)*(200+(si*41)%240))+"deg");
    sheetRain.appendChild(sp);
  }
  sheetLilies.appendChild(sheetRain);
}
var sheet = document.getElementById("contactSheet");
var backdrop = document.getElementById("sheetBackdrop");
var closeBtn = document.getElementById("sheetClose");
var lastFocus = null;

function openSheet(){
  if(!sheet) return;
  lastFocus = document.activeElement;
  sheet.hidden = false;
  requestAnimationFrame(function(){
    sheet.classList.add("open");
    backdrop.classList.add("open");
    sheet.setAttribute("aria-hidden","false");
    if(closeBtn) closeBtn.focus();
  });
  document.body.style.overflow = "hidden";
}
function closeSheet(){
  if(!sheet) return;
  sheet.classList.remove("open");
  backdrop.classList.remove("open");
  sheet.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  setTimeout(function(){ sheet.hidden = true; }, reduced ? 0 : 680);
  if(lastFocus && lastFocus.focus) lastFocus.focus();
}
document.querySelectorAll("[data-open-contact]").forEach(function(btn){
  btn.addEventListener("click", openSheet);
});
if(closeBtn) closeBtn.addEventListener("click", closeSheet);
if(backdrop) backdrop.addEventListener("click", closeSheet);
document.addEventListener("keydown", function(e){
  if(e.key === "Escape" && sheet && sheet.classList.contains("open")) closeSheet();
});
})();
