(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      '<p class="micro" style="margin:12px 0 16px;color:var(--aqua2)">' + esc(r.role) + ' &middot; ' + esc(r.relation) + ' &middot; ' + esc(r.date) + '</p>' +
      '<p style="font-size:clamp(17px,2vw,22px);color:var(--cream-dim);max-width:44em">&ldquo;' + esc(r.quote) + '&rdquo;</p></div></article>';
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
      el.style.backgroundImage = 'linear-gradient(rgba(6,40,43,.25),rgba(6,40,43,.55)),url("' + src + '")';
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
},{threshold:.18});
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

/* particles */
var canvas = document.getElementById("particles");
if(canvas){
  var ctx = canvas.getContext("2d"), dots = [], W, H;
  function size(){
    W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight;
    dots = [];
    var count = Math.min(110, Math.floor(W * H / 16000));
    for(var i=0;i<count;i++) dots.push({
      x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.6+.4,
      p:Math.random()*Math.PI*2, s:Math.random()*.25+.05, vx:(Math.random()-.5)*.08, vy:(Math.random()-.5)*.05
    });
  }
  size(); window.addEventListener("resize", size);
  function draw(t){
    ctx.clearRect(0,0,W,H);
    dots.forEach(function(d){
      var a = .25 + .55 * Math.abs(Math.sin(t*.0006*d.s*4 + d.p));
      ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
      ctx.fillStyle = "rgba(185,231,232," + a.toFixed(3) + ")"; ctx.fill();
      if(!reduced){ d.x += d.vx; d.y += d.vy;
        if(d.x<0)d.x=W; if(d.x>W)d.x=0; if(d.y<0)d.y=H; if(d.y>H)d.y=0; }
    });
    if(!reduced) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* waveform bars */
var waveEl = document.getElementById("wave");
if(waveEl && !waveEl.children.length){
  for(var wi=0; wi<48; wi++){ waveEl.appendChild(document.createElement("i")); }
}

/* elliptical audience orbit */
var orbitStage = document.querySelector(".orbit-stage");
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
    if(filmstrip) filmstrip.style.transform = "translateX(" + (-prog*46) + "%)";
    var secs = prog * 30, fr = Math.floor((secs % 1) * 24);
    if(monitorTc) monitorTc.textContent = "00:00:" + pad(Math.floor(secs)) + ":" + pad(fr);
    waveBars.forEach(function(bar,i){
      var h = 8 + Math.abs(Math.sin(i*.55 + prog*14)) * 46 + Math.abs(Math.sin(i*1.7)) * 10;
      bar.style.height = h + "px";
      bar.style.opacity = (i / waveBars.length) <= prog ? "1" : ".35";
    });
  }
}
if(pins.length && !reduced){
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
    "radial-gradient(60vmax 42vmax at 85% 18%,rgba(133,206,209,.34),transparent 65%)",
    "radial-gradient(55vmax 40vmax at 12% 80%,rgba(185,231,232,.28),transparent 65%)",
    "radial-gradient(64vmax 44vmax at 50% 0%,rgba(79,168,172,.36),transparent 68%)",
    "radial-gradient(58vmax 42vmax at 92% 85%,rgba(133,206,209,.3),transparent 65%)",
    "radial-gradient(52vmax 38vmax at 8% 22%,rgba(185,231,232,.26),transparent 65%)"
  ];
  workScene.querySelectorAll(".row").forEach(function(row,i){
    function swap(){
      var photo = window.PHOTOS && window.PHOTOS.work && window.PHOTOS.work[i];
      if(photo){
        workBg.style.background = 'linear-gradient(rgba(6,40,43,.72),rgba(6,40,43,.88)),url("' + photo + '") center/cover no-repeat';
      } else {
        workBg.style.background = washes[i % washes.length];
      }
    }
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

/* ---------- YouTube players ---------- */
var ytReady = false, ytQueue = [];
window.onYouTubeIframeAPIReady = function(){
  ytReady = true;
  ytQueue.forEach(function(fn){ fn(); });
  ytQueue = [];
};
function whenYT(fn){ if(window.YT && YT.Player){ ytReady = true; fn(); } else ytQueue.push(fn); }

var finaleWrap = document.getElementById("finaleVideo");
if(finaleWrap && !reduced){
  whenYT(function(){
    var inner = finaleWrap.querySelector(".yt-inner");
    var holder = document.createElement("div");
    inner.appendChild(holder);
    var restarting = false;
    var player = new YT.Player(holder, {
      videoId: "x8HHIJDtDuo",
      playerVars: {autoplay:1,mute:1,controls:0,playsinline:1,rel:0,modestbranding:1,disablekb:1,fs:0,iv_load_policy:3,start:2},
      events: {
        onReady: function(e){ e.target.mute(); e.target.seekTo(2, true); e.target.playVideo(); },
        onStateChange: function(e){
          if(e.data === YT.PlayerState.ENDED && !restarting){
            restarting = true;
            inner.style.opacity = "0";
            setTimeout(function(){
              player.seekTo(2, true); player.playVideo();
              inner.style.opacity = "1"; restarting = false;
            }, 650);
          }
        }
      }
    });
    new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting && player.playVideo) player.playVideo();
      });
    },{threshold:.25}).observe(finaleWrap);
    setInterval(function(){
      if(restarting || !player.getCurrentTime) return;
      var t = player.getCurrentTime();
      if(t >= 46){
        restarting = true;
        inner.style.opacity = "0";
        setTimeout(function(){
          player.seekTo(2, true); player.playVideo();
          setTimeout(function(){ inner.style.opacity = "1"; restarting = false; }, 350);
        }, 650);
      }
    }, 250);
  });
}

/* contact sheet */
var sheet = document.getElementById("contactSheet");
var backdrop = document.getElementById("sheetBackdrop");
var closeBtn = document.getElementById("sheetClose");
var contactPlayer = null, contactInner = null, contactRestarting = false, lastFocus = null;

function buildContactPlayer(){
  if(contactPlayer || reduced) return;
  var wrap = document.getElementById("contactVideo");
  if(!wrap) return;
  contactInner = wrap.querySelector(".yt-inner");
  whenYT(function(){
    if(contactPlayer) return;
    var holder = document.createElement("div");
    contactInner.appendChild(holder);
    contactPlayer = new YT.Player(holder, {
      videoId: "Cw-Y5oR6M-A",
      playerVars: {autoplay:1,mute:1,controls:0,playsinline:1,rel:0,modestbranding:1,disablekb:1,fs:0,iv_load_policy:3},
      events: {
        onReady: function(e){ e.target.mute(); e.target.playVideo(); },
        onStateChange: function(e){
          if(e.data === YT.PlayerState.ENDED && !contactRestarting){
            contactRestarting = true;
            contactInner.style.opacity = "0";
            setTimeout(function(){
              contactPlayer.seekTo(0, true); contactPlayer.playVideo();
              contactInner.style.opacity = "1"; contactRestarting = false;
            }, 550);
          }
        }
      }
    });
    setInterval(function(){
      if(contactRestarting || !contactPlayer || !contactPlayer.getDuration) return;
      var d = contactPlayer.getDuration(), t = contactPlayer.getCurrentTime();
      if(d > 2 && t > 0 && (d - t) <= 1){
        contactRestarting = true;
        contactInner.style.opacity = "0";
        setTimeout(function(){
          contactPlayer.seekTo(0, true); contactPlayer.playVideo();
          setTimeout(function(){ contactInner.style.opacity = "1"; contactRestarting = false; }, 300);
        }, 550);
      }
    }, 200);
  });
}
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
  buildContactPlayer();
  if(contactPlayer && contactPlayer.playVideo) contactPlayer.playVideo();
  document.body.style.overflow = "hidden";
}
function closeSheet(){
  if(!sheet) return;
  sheet.classList.remove("open");
  backdrop.classList.remove("open");
  sheet.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  if(contactPlayer && contactPlayer.pauseVideo) contactPlayer.pauseVideo();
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
