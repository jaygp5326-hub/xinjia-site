/* =========================================================
   王信傑個人網站｜動效（2026-12-09 定案：A 首頁 Hero＋C 作品長廊）
   用法：<body data-fx="hero"> 或 data-fx="works"
   需要先載入 GSAP 3.13 + ScrollTrigger + SplitText（CDN，見 index.html／works.html 底部）
   使用者關閉動畫（prefers-reduced-motion）或 CDN 沒載到時，網站維持原樣
   ========================================================= */
(function () {
  "use strict";
  var fx = (document.body.getAttribute("data-fx") || "").split(/\s+/);
  var has = function (k) { return fx.indexOf(k) > -1; };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  fx.forEach(function (k) { if (k) root.classList.add("fx-" + k); });

  if (reduce || !window.gsap) return; // 使用者關動畫或套件沒載到：維持原網站
  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(window.SplitText);
  var ST = window.ScrollTrigger;

  /* ---------- 1. Hero 衝擊感 ---------- */
  function heroFx() {
    var hero = document.querySelector(".hero");
    if (!hero) return;
    var media = hero.querySelector(".hero-media");

    // 背景速度線：疊在 Hero 照片上（之後有跑酷影片也可以保留）
    var c = document.createElement("canvas");
    c.className = "fx-hero-canvas";
    media.appendChild(c);
    var ctx = c.getContext("2d"), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var lines = [];
    function size() {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); window.addEventListener("resize", size);
    for (var i = 0; i < 46; i++) lines.push({ x: Math.random(), y: Math.random(), l: 60 + Math.random() * 240, s: .4 + Math.random() * 1.4, red: Math.random() < .18 });
    var running = true;
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 2;
      lines.forEach(function (p) {
        p.x -= p.s * 0.013;
        if (p.x < -0.3) { p.x = 1.1; p.y = Math.random(); }
        var x = p.x * W, y = p.y * H;
        ctx.strokeStyle = p.red ? "rgba(255,90,114,.75)" : "rgba(169,181,198,.28)";
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + p.l, y - p.l * 0.32); ctx.stroke();
      });
      requestAnimationFrame(draw);
    }
    draw();
    new IntersectionObserver(function (en) { var v = en[0].isIntersecting; if (v && !running) { running = true; draw(); } else if (!v) running = false; }).observe(hero);

    // 大標逐字衝進來
    var h1 = hero.querySelector("h1");
    var chars = window.SplitText ? new window.SplitText(h1, { type: "chars", charsClass: "char" }).chars : [h1];
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(hero.querySelector(".eyebrow"), { y: 20, opacity: 0, duration: .3 })
      .from(chars, { xPercent: 120, yPercent: 40, skewX: -30, opacity: 0, duration: .45, stagger: .022 }, "-=.15")
      .from(hero.querySelector(".lead"), { y: 24, opacity: 0, duration: .4 }, "-=.2")
      .from(hero.querySelectorAll(".btn"), { y: 24, opacity: 0, duration: .35, stagger: .05 }, "-=.3");

    // 往下捲：大標放大上飄、背景變暗
    if (ST) {
      gsap.to(h1, { scale: 1.12, yPercent: -30, opacity: .15, transformOrigin: "left bottom", ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(media, { opacity: .35, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    }
  }

  /* ---------- 3. 作品頁長廊 ---------- */
  function worksFx() {
    var grid = document.getElementById("works-grid");
    if (!grid) return;
    var wrap = document.createElement("div");
    wrap.className = "fx-gallery-wrap";
    grid.parentNode.insertBefore(wrap, grid);
    wrap.appendChild(grid);
    var bar = document.createElement("div");
    bar.className = "fx-progress";
    bar.innerHTML = "<span></span>";
    wrap.parentNode.insertBefore(bar, wrap.nextSibling);

    var mm = gsap.matchMedia();
    var cardsIn = function () {
      gsap.from(grid.children, { y: 40, opacity: 0, duration: .55, ease: "power3.out", stagger: .04, clearProps: "transform,opacity" });
    };
    // 篩選切換時，新卡片依序進場
    new MutationObserver(function () { cardsIn(); if (ST) ST.refresh(); }).observe(grid, { childList: true });
    cardsIn();

    if (!ST) return;
    mm.add("(min-width: 900px)", function () {
      var dist = function () { return Math.max(0, grid.scrollWidth - wrap.clientWidth); };
      var t = gsap.to(grid, { x: function () { return -dist(); }, ease: "none",
        scrollTrigger: { trigger: wrap, start: "center center", end: function () { return "+=" + dist(); },
          pin: wrap.parentNode, scrub: .8, invalidateOnRefresh: true,
          onUpdate: function (s) { bar.firstChild.style.transform = "scaleX(" + s.progress + ")"; } } });
      return function () { t.kill(); };
    });
    mm.add("(max-width: 899px)", function () { bar.style.display = "none"; return function () { bar.style.display = ""; }; });
  }

  if (has("hero")) heroFx();
  if (has("works")) worksFx();
})();
