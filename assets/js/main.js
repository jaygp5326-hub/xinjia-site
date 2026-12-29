/* =========================================================
   王信傑個人網站｜共用功能
   - 手機選單開合
   - 依 data.js 產生作品卡、經歷清單
   - 作品頁篩選
   - 複製 Email
   - 合作洽詢表單（打開 Email 草稿）
   ========================================================= */
(function () {
  "use strict";
  var DATA = window.SITE_DATA || {};
  var CATS = DATA.categories || {};

  /* ---------- 小工具 ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "className") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }


  /* 圖示（Lucide，ISC 授權） */
  var ICONS = {"trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />", "medal": "<path d=\"M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15\" /><path d=\"M11 12 5.12 2.2\" /><path d=\"m13 12 5.88-9.8\" /><path d=\"M8 7h8\" /><circle cx=\"12\" cy=\"17\" r=\"5\" /><path d=\"M12 18v-2h-.5\" />"};
  function icon(name) {
    var span = document.createElement("span");
    span.className = "p-ic";
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + "</svg>";
    return span;
  }

  function youtubeId(url) {
    if (!url) return null;
    var m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  function sourceName(url) {
    if (!url) return "";
    if (url.indexOf("instagram.com") > -1) return "IG";
    if (url.indexOf("facebook.com") > -1) return "FB";
    if (url.indexOf("youtube.com") > -1 || url.indexOf("youtu.be") > -1) return "YouTube";
    return "Web";
  }

  /* ---------- 作品卡 ---------- */
  /* YouTube 連結：點了在網頁裡播放（GLightbox），不用跳到 YouTube */
  /* IG 連結：取出貼文代碼，點了在網頁裡跳出 IG 的嵌入播放器 */
  function igPost(url) {
    var m = (url || "").match(/instagram\.com\/(reel|reels|p|tv)\/([\w-]+)/);
    if (!m) return null;
    return { kind: m[1] === "reels" ? "reel" : m[1], code: m[2] };
  }

  function lightboxVideo(a, url) {
    if (!window.GLightbox) return;
    var id = youtubeId(url);
    var ig = igPost(url);
    if (id) {
      a.href = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      a.setAttribute("data-gallery", "videos");
    } else if (ig) {
      a.href = "https://www.instagram.com/" + ig.kind + "/" + ig.code + "/embed/";
      a.setAttribute("data-gallery", "ig");
      a.setAttribute("data-width", "420px");
      a.setAttribute("data-height", "92vh");
    } else {
      return; /* FB、其他網站：照舊開新分頁 */
    }
    a.removeAttribute("target");
    a.classList.add("glightbox", "is-video");
    a.setAttribute("data-type", "external");
    a.appendChild(el("span", { className: "play-badge", "aria-hidden": "true" }));
  }

  /* 封面：images/works/ 裡有對應檔名就用（清單在 covers.js），沒有才用 YouTube 縮圖 */
  function workKey(w) {
    var ig = igPost(w.url);
    return w.id || youtubeId(w.url) || (ig && ig.code) || null;
  }
  var COVERS = window.SITE_COVERS || [];

  function workCard(w) {
    var hasUrl = !!w.url;
    var card = el(hasUrl ? "a" : "div", { className: "work-card" });
    if (hasUrl) { card.href = w.url; card.target = "_blank"; card.rel = "noopener"; }
    lightboxVideo(card, w.url);

    var key = workKey(w);
    var thumbSrc = w.thumb || (key && COVERS.indexOf(key) > -1 ? "images/works/" + key + ".jpg" : null) || (youtubeId(w.url) ? "https://i.ytimg.com/vi/" + youtubeId(w.url) + "/hqdefault.jpg" : null);
    if (thumbSrc) {
      var img = el("img", { className: "thumb", src: thumbSrc, alt: "", loading: "lazy" });
      img.addEventListener("error", function () {
        img.remove();
        card.classList.add("no-thumb");
      });
      card.appendChild(img);
    } else {
      card.classList.add("no-thumb");
    }
    card.setAttribute("data-source", sourceName(w.url));

    var tag = w.year + "｜" + (w.role || CATS[w.category] || "");
    card.appendChild(el("div", { className: "meta" }, [
      el("span", { className: "tag", text: tag }),
      el("span", { className: "title", text: w.title })
    ]));
    return card;
  }

  function renderWorks(container, list) {
    container.innerHTML = "";
    list.forEach(function (w) { container.appendChild(workCard(w)); });
  }

  /* 首頁精選：商業作品（featured）＋品牌合作（featuredBrand） */
  var featured = document.getElementById("featured-grid");
  if (featured && DATA.works) {
    renderWorks(featured, DATA.works.filter(function (w) { return w.featured; }).slice(0, 3));
  }
  var brandGrid = document.getElementById("brand-grid");
  if (brandGrid && DATA.works) {
    renderWorks(brandGrid, DATA.works.filter(function (w) { return w.featuredBrand; }).slice(0, 3));
  }

  /* ---------- 長影片（關於頁）：先放縮圖，點了才載入播放器，手機比較快 ---------- */
  var longBox = document.getElementById("long-videos");
  if (longBox && DATA.longVideos) {
    DATA.longVideos.forEach(function (v) {
      var id = youtubeId(v.url);
      if (!id) return;
      var btn = el("button", { type: "button", className: "lite-yt", "aria-label": "播放：" + v.title }, [
        el("img", { src: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", alt: "", loading: "lazy" }),
        el("span", { className: "play", "aria-hidden": "true", text: "▶" })
      ]);
      btn.addEventListener("click", function () {
        var f = el("iframe", {
          src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0",
          title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", loading: "lazy"
        });
        btn.replaceWith(f);
      });
      longBox.appendChild(el("figure", { className: "video-item" }, [
        el("div", { className: "video-frame" }, [btn]),
        el("figcaption", {}, [el("span", { className: "y", text: String(v.year || "") }), document.createTextNode(v.title)])
      ]));
    });
  }

  /* ---------- 免費教學影片（課程頁） ---------- */
  var tutBox = document.getElementById("tutorials");
  if (tutBox && DATA.tutorials) {
    DATA.tutorials.forEach(function (t, i) {
      var id = youtubeId(t.url);
      var a = el("a", { className: "tut-card", href: t.url, target: "_blank", rel: "noopener" }, [
        el("img", { src: "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg", alt: "", loading: "lazy" }),
        el("span", { className: "tag", text: String(i + 1).padStart(2, "0") + "｜" + t.level }),
        el("span", { className: "title", text: t.title })
      ]);
      lightboxVideo(a, t.url);
      if (i >= 6) a.classList.add("is-more");
      tutBox.appendChild(a);
    });
  }

  /* ---------- 照片 ---------- */
  var PHOTOS = DATA.photos || [];
  function renderPhotos(box, list) {
    box.innerHTML = "";
    list.forEach(function (ph) {
      var img = el("img", { src: ph.src, alt: ph.alt || "", loading: "lazy" });
      if (ph.pos) img.style.objectPosition = ph.pos;
      var link = el("a", { href: ph.src, className: "glightbox", "data-gallery": box.id || "photos", "aria-label": "放大照片：" + (ph.alt || "") }, [img]);
      var fig = el("figure", { className: "photo" }, [link]);
      box.appendChild(fig);
    });
  }
  var photoHome = document.getElementById("photo-grid");
  if (photoHome && PHOTOS.length) {
    renderPhotos(photoHome, PHOTOS.slice(0, 6));
    document.getElementById("photos-home").hidden = false;
  }

  /* 作品頁：分類篩選（預設先顯示商業拍攝）＋照片牆 */
  var wall = document.getElementById("photo-wall");
  if (wall && PHOTOS.length) {
    /* 照片牆：每張照片在 data.js 用 area 指定位置（排法在 style.css） */
    var list = PHOTOS.slice(0, 12);
    renderPhotos(wall, list);
    Array.prototype.forEach.call(wall.children, function (fig, i) { if (list[i].area) fig.style.gridArea = list[i].area; });
  }

  var allGrid = document.getElementById("works-grid");
  var filterBar = document.getElementById("works-filters");
  if (allGrid && DATA.works) {
    var sorted = DATA.works.slice().sort(function (a, b) { return b.year - a.year; });
    var current = CATS.film ? "film" : "all";

    function apply() {
      var list = current === "all" ? sorted : sorted.filter(function (w) { return w.category === current; });
      renderWorks(allGrid, list);
      Array.prototype.forEach.call(filterBar.querySelectorAll(".chip"), function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-filter") === current ? "true" : "false");
      });
    }

    if (filterBar) {
      /* 順序：data.js categories 的順序，最後是「全部」 */
      Object.keys(CATS).concat(["all"]).forEach(function (k) {
        var btn = el("button", { type: "button", className: "chip", "data-filter": k, "aria-pressed": "false" }, [
          document.createTextNode(k === "all" ? "全部" : CATS[k])
        ]);
        btn.addEventListener("click", function () { current = k; apply(); });
        filterBar.appendChild(btn);
      });
      /* 網址帶 #brand 這類分類時，直接切到那一類 */
      var fromHash = (location.hash || "").replace("#", "");
      if (CATS[fromHash] || fromHash === "all") current = fromHash;
    }
    apply();
  }

  /* ---------- 經歷清單 ---------- */
  function renderList(id, items, withPlace) {
    var ul = document.getElementById(id);
    if (!ul || !items) return;
    var lastYear = null;
    items.forEach(function (it) {
      var row = el(it.url ? "a" : "div", { className: "row" + (it.highlight ? " hl" : "") });
      if (it.url) { row.href = it.url; row.target = "_blank"; row.rel = "noopener"; }
      row.appendChild(el("span", { className: "y", text: String(it.year) }));
      row.appendChild(el("span", { className: "t", text: it.title }));
      if (withPlace && it.place) {
        var pl = el("span", { className: "p", text: it.place });
        if (it.place === "冠軍") pl.insertBefore(icon("trophy"), pl.firstChild);
        else if (it.place === "亞軍") pl.insertBefore(icon("medal"), pl.firstChild);
        row.appendChild(pl);
      }
      /* 同一年的第一列加 new-year：畫黃色分隔線、只顯示一次年份 */
      ul.appendChild(el("li", { className: it.year !== lastYear ? "new-year" : "" }, [row]));
      lastYear = it.year;
    });
  }
  renderList("list-results", DATA.results, true);
  renderList("list-teaching", DATA.teaching, false);

  /* 教學經歷：依 type 分類 */
  var tg = document.getElementById("teaching-groups");
  if (tg && DATA.teaching) {
    (DATA.teachingTypes || []).forEach(function (type) {
      var items = DATA.teaching.filter(function (t) { return t.type === type; });
      if (!items.length) return;
      var ul = el("ul", {});
      items.forEach(function (it) {
        var node = it.url ? el("a", { href: it.url, target: "_blank", rel: "noopener", text: it.title }) : el("span", { text: it.title });
        ul.appendChild(el("li", {}, [node]));
      });
      tg.appendChild(el("div", { className: "teach-group" }, [el("h3", { text: type }), ul]));
    });
  }

  /* 數字：作品數自動算 */
  Array.prototype.forEach.call(document.querySelectorAll("[data-count]"), function (node) {
    var key = node.getAttribute("data-count");
    var works = DATA.works || [];
    var n = 0;
    if (key === "brand+film") n = works.filter(function (w) { return w.category === "brand" || w.category === "film"; }).length;
    else if (CATS[key]) n = works.filter(function (w) { return w.category === key; }).length;
    if (n) node.textContent = n >= 20 ? Math.floor(n / 10) * 10 + "+" : String(n);
  });

  /* ---------- 手機選單 ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "關閉選單" : "打開選單");
    });
  }

  /* 目前頁面在選單上標示 */
  var page = document.body.getAttribute("data-page");
  if (page) {
    var current = document.querySelector('.nav-links a[data-page="' + page + '"]');
    if (current) current.setAttribute("aria-current", "page");
  }

  /* ---------- 複製 Email ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () { var t = btn.textContent; btn.textContent = "已複製"; setTimeout(function () { btn.textContent = t; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt("複製這個 Email：", text); });
      } else {
        window.prompt("複製這個 Email：", text);
      }
    });
  });

  /* ---------- 合作洽詢表單 ---------- */
  var form = document.getElementById("inquiry-form");
  /* 從課程頁「團體邀約」點過來（contact.html#group）：合作類型直接選好 */
  if (form && location.hash === "#group") {
    var sel = form.elements.type;
    Array.prototype.forEach.call(sel.options, function (o) { if (o.value.indexOf("團體") > -1) sel.value = o.value; });
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var subject = "【合作洽詢】" + (f.company.value || f.name.value) + "｜" + f.type.value;
      var body = [
        "姓名：" + f.name.value,
        "公司／單位：" + f.company.value,
        "聯絡方式：" + f.contact.value,
        "合作類型：" + f.type.value,
        "預計日期：" + f.date.value,
        "預算範圍：" + f.budget.value,
        "",
        "需求說明：",
        f.message.value
      ].join("\n");
      var to = (DATA.profile && DATA.profile.email) || "";
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var note = document.getElementById("form-status");
      if (note) note.textContent = "已打開你的 Email 程式，確認內容後按寄出。沒有跳出來的話，請直接寄到 " + to;
    });
  }

  /* 頁尾年份 */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------- 照片放大、影片站內播放 ---------- */
  if (window.GLightbox) {
    GLightbox({ selector: ".glightbox", touchNavigation: true, loop: true, width: "960px", height: "540px", videosWidth: "960px" });
  }

  /* ---------- 卡片和照片輕輕淡入（手機開「減少動態」就不做） ---------- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".work-card, .photo-grid .photo, .tile, .course, .svc article, .teach-group, .tut-card, .contact-item, .roles > div");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(targets, function (t) {
      if (t.getBoundingClientRect().top < window.innerHeight) return;
      t.classList.add("reveal");
      io.observe(t);
    });
  }
})();

/* 課程卡：點卡片或「看完整方案」跳出詳細方案視窗（內容在 courses.html 的 template） */
(function () {
  var modal = document.getElementById("course-modal");
  if (!modal) return;
  var body = modal.querySelector(".cmodal-body");
  var closeBtn = modal.querySelector(".cmodal-x");
  var lastFocus = null;
  function open(id) {
    var t = document.getElementById(id);
    if (!t) return;
    body.innerHTML = "";
    body.appendChild(t.content.cloneNode(true));
    var h = body.querySelector("h3");
    if (h) h.id = "cmodal-title";
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  }
  function close() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".course[data-detail]"), function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return; /* 報名、LINE 按鈕照常 */
      open(card.getAttribute("data-detail"));
    });
  });
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) close(); });
})();
