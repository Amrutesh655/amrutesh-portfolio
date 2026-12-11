(function () {
  const heading = document.getElementById("heroText");
  if (!heading) return;

  const words = heading.textContent.trim().split(" ");
  heading.textContent = "";

  words.forEach((word, wordIndex) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "word";

    [...word].forEach((char, charIndex) => {
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = char;
      span.style.animationDelay =
        `${0.5 + (wordIndex * 0.6) + (charIndex * 0.05)}s`;

      wordSpan.appendChild(span);
    });

    heading.appendChild(wordSpan);

    if (wordIndex === 1) {
      heading.appendChild(document.createElement("br"));
    } else if (wordIndex < words.length - 1) {
      heading.appendChild(document.createTextNode(" "));
    }
  });
})();
(function(){
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
 document.querySelectorAll('.rv').forEach(function(e,i){gsap.from(e,{y:36,opacity:0,duration:.7,delay:(i%4)*.06,scrollTrigger:{trigger:e,start:'top 90%'}})});
 var h=document.querySelector('h1');gsap.from(h,{y:60,opacity:0,duration:1.1,ease:'power3.out'});
 document.querySelectorAll('[data-n]').forEach(function(e){var o={v:0},n=+e.dataset.n;gsap.to(o,{v:n,duration:1.4,ease:'power2.out',scrollTrigger:{trigger:e,start:'top 90%'},onUpdate:function(){e.textContent=Math.round(o.v)}})});
}
if(!window.THREE)return;
var cv=document.getElementById('c'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,1,.1,50);C.position.set(0,1.6,9);C.lookAt(0,1.3,0);
S.add(new THREE.HemisphereLight(0xfff3e0,0x5b3a24,.95));
var d=new THREE.DirectionalLight(0xffffff,.9);d.position.set(3,6,5);S.add(d);
function M(c,r,e){return new THREE.MeshStandardMaterial({color:c,roughness:r||.55,emissive:e||0x000000})}
function add(p,g,m,x,y,z){var o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
var G=new THREE.Group(),body=new THREE.Group(),head=new THREE.Group(),lap=new THREE.Group();
G.add(body,head,lap);S.add(G);
var blk=M(0x16120e),brn=M(0x7a4a2b),crm=M(0xf3ebdd,.7);
add(G,new THREE.CylinderGeometry(1.15,1.25,.16,56),blk,0,0,0);
var ring=add(G,new THREE.TorusGeometry(1.17,.035,8,72),M(0xb7793f,.4,0xb7793f),0,.09,0);ring.rotation.x=Math.PI/2;
[-.2,.2].forEach(function(x){add(body,new THREE.CylinderGeometry(.13,.13,.6,16),blk,x,.55,0);add(body,new THREE.BoxGeometry(.28,.14,.42),crm,x,.3,.08)});
add(body,new THREE.CylinderGeometry(.42,.5,.95,28),brn,0,1.3,0);
[-1,1].forEach(function(s){var a=add(body,new THREE.CylinderGeometry(.1,.1,.75,14),brn,s*.55,1.3,.12);a.rotation.set(.5,0,s*.25)});
add(head,new THREE.SphereGeometry(.52,40,40),crm,0,2.25,0);
add(head,new THREE.SphereGeometry(.55,40,20,0,Math.PI*2,0,Math.PI/2),blk,0,2.33,0);
add(head,new THREE.BoxGeometry(.5,.05,.4),blk,0,2.34,.55);
[-.18,.18].forEach(function(x){add(head,new THREE.SphereGeometry(.05,12,12),blk,x,2.22,.49)});
add(lap,new THREE.BoxGeometry(.8,.5,.05),blk,0,1.5,.58);
add(lap,new THREE.BoxGeometry(.7,.4,.02),M(0xb7793f,.3,0xb7793f),0,1.5,.61);
lap.rotation.x=-.25;
var K=[[.66,-.45,.8,0],[-.64,Math.PI*2+.45,.85,1],[.72,Math.PI*4,.55,0],[-.64,Math.PI*6+.45,.85,0],[.66,Math.PI*8-.45,.85,0]],cur=[.66,-.45,.8,0],mx=0,secs=[];
function sz(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();secs=[].map.call(document.querySelectorAll('section'),function(s){return[s.offsetTop,s.offsetHeight]})}
sz();addEventListener('resize',sz);addEventListener('load',sz);
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5});
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function T(){
 var pos=scrollY+innerHeight*.5,i=0,c=function(n){return secs[n][0]+secs[n][1]/2};
 for(var j=0;j<secs.length;j++)if(c(j)<=pos)i=j;
 var n2=Math.min(i+1,secs.length-1),t=i===n2?0:Math.min(1,Math.max(0,(pos-c(i))/(c(n2)-c(i))));
 t=Math.min(1,Math.max(0,(t-.35)/.3));t=t*t*(3-2*t);
 var a=K[Math.min(i,4)],b=K[Math.min(i+1,4)],narrow=innerWidth<820,tg=[];
 for(var k=0;k<4;k++)tg[k]=a[k]+(b[k]-a[k])*t;
 if(narrow){tg[0]=0;tg[2]*=.6}
 for(k=0;k<4;k++)cur[k]+=(tg[k]-cur[k])*(reduce?1:.08);
 var time=performance.now()/1000,sc=cur[2]*(narrow?1:Math.min(1.1,innerHeight/760+.3));
 G.position.set(cur[0]*Math.tan(16*Math.PI/180)*9*C.aspect,Math.sin(time*1.6)*.06-.2,0);
 G.scale.setScalar(sc);G.rotation.y=cur[1]+mx*.6;
 head.position.y=cur[3]*.45;lap.position.z=cur[3]*.5;lap.position.y=cur[3]*-.1;
 ring.rotation.z=time*.8;
 R.render(S,C);requestAnimationFrame(T)}
T();
})();
(function(){var l=document.querySelector('.logo');if(!l)return;
setInterval(function(){l.classList.add('roll');setTimeout(function(){l.classList.remove('roll')},1400)},4500)})();
// Active navigation item
(function () {
  const items = document.querySelectorAll('.dock-item');

  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
})();
(function(){
  var p=document.querySelector('#top .lead');
  if(!p)return;
  var words=p.textContent.trim().split(/\s+/);
  p.textContent='';
  words.forEach(function(w,i){
    var s=document.createElement('span');
    s.className='blur-word';
    s.textContent=w;
    s.style.animationDelay=(1.8+i*.04)+'s';
    p.appendChild(s);
    if(i<words.length-1)p.appendChild(document.createTextNode(' '));
  });
})();
(function(){
  if(matchMedia('(pointer:coarse)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  document.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('mousemove',function(e){
      var r=b.getBoundingClientRect();
      b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)';
    });
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
})();

(function () {
  const card = document.querySelector(".premium-card");
  if (!card) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        card.classList.add("visible");
        observer.unobserve(card);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(card);

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
})();

// PREMIUM INFO CARD ANIMATION

(function () {
  const card = document.querySelector(".card.info");

  if (!card) return;

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        card.classList.add("visible");
        observer.unobserve(card);
      }
    });
  }, { threshold: 0.15 });

  observer.observe(card);

  // Mouse-following spotlight
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    card.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`
    );

    card.style.setProperty(
      "--mouse-y",
      `${e.clientY - rect.top}px`
    );
  });
})();

// STACK SECTION EFFECTS
(function () {
  var sec = document.getElementById('stack');
  if (!sec) return;

  // 1) Shimmer-wave heading: wrap every letter, keep the outlined span intact
  var h = sec.querySelector('h2'), idx = 0;
  if (h) {
    h.setAttribute('aria-label', h.textContent.trim());
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'sw-word';
            w.setAttribute('aria-hidden', 'true');
            Array.from(part).forEach(function (ch) {
              var c = document.createElement('span');
              c.className = 'sw-char';
              c.style.setProperty('--i', idx++);
              c.textContent = ch;
              w.appendChild(c);
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          wrap(n);
        }
      });
    })(h);
  }

  // 2) Lead line: blur-in word by word
  var lead = sec.querySelector(':scope > .lead');
  if (lead) {
    var words = lead.textContent.trim().split(/\s+/);
    lead.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'rev-word';
      s.style.setProperty('--w', i);
      s.textContent = w;
      lead.appendChild(s);
      if (i < words.length - 1) lead.appendChild(document.createTextNode(' '));
    });
  }

  // 3) Start the animations when the section scrolls into view
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) {
        if (e.isIntersecting) { sec.classList.add('in'); o.disconnect(); }
      });
    }, { threshold: 0.3 }).observe(sec);
  } else {
    sec.classList.add('in');
  }

  // 4) Cards: cursor spotlight + soft 3D tilt (tilt only on mouse devices)
  var tilt = matchMedia('(pointer:fine)').matches &&
             !matchMedia('(prefers-reduced-motion:reduce)').matches;
  sec.querySelectorAll('.g4 .card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect(),
          x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      if (tilt && window.gsap) {
        gsap.to(card, {
          rotationX: ((y / r.height) - .5) * -8,
          rotationY: ((x / r.width) - .5) * 8,
          transformPerspective: 800,
          duration: .4, ease: 'power2.out', overwrite: 'auto'
        });
      }
    });
    card.addEventListener('pointerleave', function () {
      if (window.gsap) gsap.to(card, { rotationX: 0, rotationY: 0, duration: .6, ease: 'power3.out', overwrite: 'auto' });
    });
  });
})();

// WORK SECTION EFFECTS
(function () {
  var sec = document.getElementById('work');
  if (!sec) return;

  // 1) Heading: wrap letters (the outlined span keeps its class)
  var h = sec.querySelector('h2'), idx = 0;
  if (h) {
    h.setAttribute('aria-label', h.textContent.trim());
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'wk-word';
            w.setAttribute('aria-hidden', 'true');
            Array.from(part).forEach(function (ch) {
              var c = document.createElement('span');
              c.className = 'wk-char';
              c.style.setProperty('--i', idx++);
              c.textContent = ch;
              w.appendChild(c);
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          wrap(n);
        }
      });
    })(h);
  }

  // 2) Start when the section scrolls into view
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) {
        if (e.isIntersecting) { sec.classList.add('in'); o.disconnect(); }
      });
    }, { threshold: 0.25 }).observe(sec);
  } else {
    sec.classList.add('in');
  }

  // 3) Cards: spotlight, 3D tilt, number parallax (mouse devices only)
  var fine = matchMedia('(pointer:fine)').matches &&
             !matchMedia('(prefers-reduced-motion:reduce)').matches;
  sec.querySelectorAll('.pcard').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect(),
          x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      if (!fine) return;
      card.style.setProperty('--tx', ((x / r.width) - .5) * -14);
      card.style.setProperty('--ty', ((y / r.height) - .5) * -14);
      if (window.gsap) {
        gsap.to(card, {
          rotationX: ((y / r.height) - .5) * -7,
          rotationY: ((x / r.width) - .5) * 7,
          transformPerspective: 900,
          duration: .4, ease: 'power2.out', overwrite: 'auto'
        });
      }
    });
    card.addEventListener('pointerleave', function () {
      card.style.setProperty('--tx', 0);
      card.style.setProperty('--ty', 0);
      if (window.gsap) gsap.to(card, { rotationX: 0, rotationY: 0, duration: .6, ease: 'power3.out', overwrite: 'auto' });
    });
  });
})();

// STATS SECTION EFFECTS
(function () {
  var sec = document.getElementById('stats');
  if (!sec) return;

  // 1) Heading: wrap letters (outlined span keeps its class)
  var h = sec.querySelector('h2'), idx = 0;
  if (h) {
    h.setAttribute('aria-label', h.textContent.trim());
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'st-word';
            w.setAttribute('aria-hidden', 'true');
            Array.from(part).forEach(function (ch) {
              var c = document.createElement('span');
              c.className = 'st-char';
              c.style.setProperty('--i', idx++);
              c.textContent = ch;
              w.appendChild(c);
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          wrap(n);
        }
      });
    })(h);
  }

  // 2) Odometer digits: each digit becomes a rolling column
  sec.querySelectorAll('[data-count]').forEach(function (b) {
    var n = String(b.dataset.count);
    b.textContent = '';
    b.classList.add('odo');
    b.setAttribute('aria-label', n);
    n.split('').forEach(function (d, i) {
      var col = document.createElement('span');
      col.className = 'odo-col';
      col.setAttribute('aria-hidden', 'true');
      var strip = document.createElement('span');
      strip.className = 'odo-strip';
      strip.style.setProperty('--d', d);
      strip.style.setProperty('--k', i);
      for (var k = 0; k < 20; k++) {
        var s = document.createElement('span');
        s.textContent = k % 10;
        strip.appendChild(s);
      }
      col.appendChild(strip);
      b.appendChild(col);
    });
  });

  // 3) Start when the section scrolls into view
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) {
        if (e.isIntersecting) { sec.classList.add('in'); o.disconnect(); }
      });
    }, { threshold: 0.3 }).observe(sec);
  } else {
    sec.classList.add('in');
  }

  // 4) Cards: spotlight + 3D tilt (tilt on mouse devices only)
  var fine = matchMedia('(pointer:fine)').matches &&
             !matchMedia('(prefers-reduced-motion:reduce)').matches;
  sec.querySelectorAll('.scard').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect(),
          x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      if (fine && window.gsap) {
        gsap.to(card, {
          rotationX: ((y / r.height) - .5) * -8,
          rotationY: ((x / r.width) - .5) * 8,
          transformPerspective: 800,
          duration: .4, ease: 'power2.out', overwrite: 'auto'
        });
      }
    });
    card.addEventListener('pointerleave', function () {
      if (window.gsap) gsap.to(card, { rotationX: 0, rotationY: 0, duration: .6, ease: 'power3.out', overwrite: 'auto' });
    });
  });
})();

// CONTACT SECTION EFFECTS
(function () {
  var sec = document.getElementById('contact');
  if (!sec) return;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var term = sec.querySelector('.term'),
      typed = sec.querySelector('.typed'),
      h = sec.querySelector('h2'),
      chars = [];

  // 1) Heading: wrap letters (the outlined span keeps its class)
  if (h) {
    h.setAttribute('aria-label', h.textContent.trim());
    (function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'dc-word';
            w.setAttribute('aria-hidden', 'true');
            Array.from(part).forEach(function (ch) {
              var c = document.createElement('span');
              c.className = 'dc-char';
              c.textContent = ch;
              w.appendChild(c);
              chars.push({ el: c, ch: ch, last: 0, done: false });
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          wrap(n);
        }
      });
    })(h);
  }

  // 2) Decode / scramble effect
  function scramble() {
    if (!h || reduce) { if (h) h.classList.add('glitch'); return; }
    var set = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/';
    chars.forEach(function (c, i) {
      c.el.style.width = c.el.getBoundingClientRect().width + 'px'; // keep layout steady
      c.t = 350 + i * 75 + Math.random() * 350;
      if (!/[a-z0-9]/i.test(c.ch)) { c.done = true; return; }
      c.el.classList.add('scr');
    });
    var t0 = performance.now();
    (function frame(now) {
      var dt = now - t0, left = 0;
      chars.forEach(function (c) {
        if (c.done) return;
        if (dt >= c.t) { c.el.textContent = c.ch; c.el.classList.remove('scr'); c.done = true; return; }
        left++;
        if (now - c.last > 55) { c.el.textContent = set.charAt(Math.random() * set.length | 0); c.last = now; }
      });
      if (left) { requestAnimationFrame(frame); }
      else {
        chars.forEach(function (c) { c.el.style.width = ''; });
        h.classList.add('glitch');
      }
    })(t0);
  }

  // 3) Terminal: type the command, then reveal the rows
  function typeCmd() {
    if (!typed || !term) return;
    var s = typed.getAttribute('data-text') || '', i = 0;
    if (reduce) { typed.textContent = s; term.classList.add('ready'); return; }
    (function step() {
      typed.textContent = s.slice(0, ++i);
      if (i < s.length) setTimeout(step, 55 + Math.random() * 50);
      else setTimeout(function () { term.classList.add('ready'); }, 250);
    })();
  }

  // 4) Start when the section scrolls into view
  function start() {
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    fontsReady.then(function () { scramble(); setTimeout(typeCmd, 600); });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { o.disconnect(); start(); } });
    }, { threshold: 0.3 }).observe(sec);
  } else {
    start();
  }

  // 5) Copy buttons
  sec.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = b.getAttribute('data-copy');
      function ok() {
        b.textContent = 'COPIED ✓';
        b.classList.add('done');
        setTimeout(function () { b.textContent = 'COPY'; b.classList.remove('done'); }, 1600);
      }
      function fallback() {
        var t = document.createElement('textarea');
        t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); ok(); } catch (e) {}
        document.body.removeChild(t);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback);
      else fallback();
    });
  });

  // 6) Live IST clock
  var clock = document.getElementById('ist');
  if (clock) {
    var tick = function () {
      try {
        clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false });
      } catch (e) { clock.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false }); }
    };
    tick();
    setInterval(tick, 1000);
  }
})();