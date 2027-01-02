/* 合作洽詢頁：服務磚＋點開的預覽視窗（2027-01-02）
   服務文字改這裡的 SERVICES；作品清單自動從 data.js 抓（每類最新 4 件）。 */
(function () {
  var D = window.SITE_DATA || {};
  var P = D.profile || {};
  var LINE = P.line || "https://line.me/ti/p/pc4E0de1wx";
  var EMAIL = P.email || "jay.gp5326@gmail.com";
  var works = D.works || [];

  function ytId(u) { var m = (u || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : ""; }
  function src(u) { return /youtube|youtu\.be/.test(u) ? "YouTube" : /instagram/.test(u) ? "IG" : /facebook/.test(u) ? "FB" : "網頁"; }
  function byYear(a, b) { return (b.year || 0) - (a.year || 0); }
  function isStunt(w) { return w.category === "film" && (/MV/.test(w.title) || w.role === "動作指導" || /葉式特工/.test(w.title)); }

  var SERVICES = [
    { id: "brand", tier: "hero", zh: "品牌合作・社群短影音", hint: "IG Reels 業配與長期贊助",
      pitch: "IG 短影音業配和長期贊助，把產品自然放進跑酷內容裡。方案 A／B／C 依曝光內容不同，來信索取完整提案。",
      offer: ["單支 IG Reels 業配", "Reels＋限時動態組合", "長期贊助合作"],
      clients: ["藍光盾", "果果能量", "VOUX", "T-Rex Ultra", "Pisooka", "GVAST"],
      list: function () { return works.filter(function (w) { return w.category === "brand"; }); } },
    { id: "film", tier: "main", zh: "商業拍攝", hint: "廣告・形象片・產品影片",
      pitch: "廣告、品牌形象片、產品影片裡的跑酷演出。從動作設計到現場演出，配合腳本和鏡頭位置把畫面做到位。",
      offer: ["配合腳本與鏡位設計動作", "現場演出，可多次重拍同一動作", "提供動作分鏡建議"],
      clients: ["Hoka", "Dcard", "Tumaz Apparel", "Horizons", "非常G車"],
      bg: "images/photos/05.jpg",
      list: function () { return works.filter(function (w) { return w.category === "film" && !isStunt(w); }); } },
    { id: "stunt", tier: "main", zh: "動作指導・特技", hint: "MV 動作設計與現場安全",
      pitch: "MV、短片、廣告的跑酷動作設計、排練和現場安全。演員不會跑酷也沒關係，我會依他的程度設計動作。",
      offer: ["動作設計與分鏡", "演員排練與安全指導", "特技演出"],
      clients: ["黃奇斌", "火把音樂", "葉式特工"],
      bg: "images/photos/01.jpg",
      list: function () { return works.filter(isStunt); } },
    { id: "show", tier: "sub", zh: "跑酷表演",
      pitch: "活動開幕、藝術節、校園招生的現場演出，依場地設計表演內容和長度。",
      offer: ["依場地勘查設計動線", "依活動需求安排演出長度", "可搭配體驗教學"],
      clients: ["白晝之夜", "松菸水水劇場節", "西門電影公園", "八三夭", "淡江大學跑酷社"],
      list: function () { return works.filter(function (w) { return w.category === "show"; }); } },
    { id: "group", tier: "sub", zh: "團體課程",
      pitch: "企業團建、學校社團、營隊、體驗活動和講座，依人數、年齡和場地設計內容。",
      offer: ["企業團建", "學校社團與營隊", "講座與體驗活動"],
      clients: ["哈伯祿塔實驗小學", "展賦自學團", "淡江大學跑酷社", "新光三越"],
      list: function () { return (D.teaching || []).filter(function (t) { return t.url; }); } },
    { id: "media", tier: "sub", zh: "節目媒體",
      pitch: "綜藝節目、新聞專訪、人物紀錄片的跑酷演出與受訪。",
      offer: ["節目演出與挑戰", "人物專訪", "紀錄片拍攝"],
      clients: ["綜藝大集合", "小明星大跟班", "台灣體能王", "客家電視台"],
      list: function () { return works.filter(function (w) { return w.category === "media"; }); } }
  ];

  /* 數字（自動算） */
  var n = function (c) { return works.filter(function (w) { return w.category === c; }).length; };
  var proof = document.getElementById("ct-proof");
  if (proof) {
    proof.innerHTML =
      "<span><b>" + n("brand") + "</b>個品牌合作</span>" +
      "<span><b>" + n("film") + "</b>支影視作品</span>" +
      "<span><b>" + n("media") + "</b>次節目媒體</span>" +
      "<span><b>7</b>年跑酷資歷</span>";
  }

  /* 服務磚 */
  var gTop = document.getElementById("ct-grid-main"), gSub = document.getElementById("ct-grid-sub");
  if (!gTop || !gSub) return;
  var arrow = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11 11 3M5 3h6v6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  SERVICES.forEach(function (s) {
    var count = s.list().length;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ct-tile t-" + s.tier;
    b.innerHTML = (s.bg ? '<span class="bgimg" style="background-image:url(' + s.bg + ')" aria-hidden="true"></span>' : "") + '<span class="cnt" aria-hidden="true">' + count + "</span>" +
      (s.tier !== "sub" ? '<span class="arr">' + arrow + "</span>" : "") +
      '<span class="zh">' + s.zh + "</span>" +
      (s.hint ? '<span class="hint">' + s.hint + "</span>" : "");
    b.setAttribute("aria-label", s.zh + "，看案例與洽詢");
    b.addEventListener("click", function () { open(s, b); });
    (s.tier === "sub" ? gSub : gTop).appendChild(b);
  });

  /* 視窗 */
  var sheet = document.getElementById("ct-sheet"), scrim = document.getElementById("ct-scrim");
  var $ = function (id) { return document.getElementById(id); };
  var cur = null, last = null;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function open(s, from) {
    cur = s; last = from;
    $("cs-title").textContent = s.zh;
    $("cs-pitch").textContent = s.pitch;
    $("ct-sheet").className = "ct-sheet is-" + s.tier;
    var list = s.list().slice().sort(byYear);
    var vid = list.filter(function (w) { return ytId(w.url); })[0];
    var media = vid
      ? '<a class="cs-media" href="https://www.youtube.com/watch?v=' + ytId(vid.url) + '" target="_blank" rel="noopener" data-yt="' + ytId(vid.url) + '"><img src="https://i.ytimg.com/vi/' + ytId(vid.url) + '/hqdefault.jpg" alt=""><span class="play" aria-hidden="true">▶</span><span class="cap">' + esc(vid.title) + "</span></a>"
      : "";
    var items = list.slice(0, 4).map(function (w) {
      return '<a class="cs-work" href="' + esc(w.url) + '" target="_blank" rel="noopener"><span class="yr">' + (w.year || "") + '</span><span class="t">' + esc(w.title) + '</span><span class="pf">' + src(w.url) + "</span></a>";
    }).join("");
    $("cs-body").innerHTML = media +
      '<div><h3>合作過</h3><div class="cs-chips">' + s.clients.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div></div>" +
      '<div><h3>可以做</h3><ul class="cs-offer">' + s.offer.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul></div>" +
      (items ? '<div><h3>代表作品</h3><div class="cs-works">' + items + "</div></div>" : "");
    var yt = $("cs-body").querySelector("[data-yt]");
    if (yt && window.GLightbox) {
      yt.addEventListener("click", function (e) {
        e.preventDefault();
        GLightbox({ elements: [{ href: "https://www.youtube-nocookie.com/embed/" + yt.getAttribute("data-yt"), type: "video", source: "youtube" }], autoplayVideos: true }).open();
      });
    }
    $("cs-body").scrollTop = 0;
    $("cs-compose").hidden = true;
    $("cs-ask").hidden = false;
    scrim.hidden = false; sheet.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(function () { requestAnimationFrame(function () { scrim.classList.add("on"); sheet.classList.add("on"); }); });
    $("cs-close").focus({ preventScroll: true });
  }
  function close() {
    scrim.classList.remove("on"); sheet.classList.remove("on");
    document.body.classList.remove("modal-open");
    var done = function () { sheet.hidden = true; scrim.hidden = true; };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done(); else setTimeout(done, 300);
    if (last) last.focus({ preventScroll: true });
  }
  $("cs-close").addEventListener("click", close);
  scrim.addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) close(); });
  var y0 = null, head = $("cs-head");
  head.addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  head.addEventListener("touchend", function (e) { if (y0 !== null && e.changedTouches[0].clientY - y0 > 70) close(); y0 = null; });

  /* 洽詢：先跳出寫好的訊息，再選 LINE 或 Email */
  function msgFor(s) {
    return "信傑你好，我想洽詢「" + s.zh + "」合作。\n品牌／公司：\n聯絡人：\n預計時程：\n預算範圍：\n需求說明：";
  }
  function toast(t) { var el = $("ct-toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 2200); }
  $("cs-ask").addEventListener("click", function () {
    $("cs-msg").value = msgFor(cur);
    $("cs-compose").hidden = false;
    $("cs-ask").hidden = true;
    var sub = encodeURIComponent("合作洽詢：" + cur.zh);
    $("cs-mail").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + sub + "&body=" + encodeURIComponent($("cs-msg").value);
    $("cs-msg").focus();
  });
  $("cs-msg").addEventListener("input", function () {
    $("cs-mail").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + encodeURIComponent("合作洽詢：" + cur.zh) + "&body=" + encodeURIComponent($("cs-msg").value);
  });
  $("cs-line").addEventListener("click", function () {
    var text = $("cs-msg").value, ta = $("cs-msg");
    var fail = function () { ta.select(); toast("請長按選取上面的文字複製"); };
    try {
      navigator.clipboard.writeText(text).then(function () { toast("已複製，到 LINE 貼上就能送出"); }, fail);
    } catch (e) { fail(); }
    window.open(LINE, "_blank", "noopener");
  });
  /* Media Kit 索取：直接打開品牌合作的洽詢 */
  var kit = document.getElementById("ct-kit-btn");
  if (kit) kit.addEventListener("click", function () {
    open(SERVICES[0], kit);
    $("cs-ask").click();
    $("cs-msg").value = "信傑你好，想索取 Media Kit 合作資料。\n品牌／公司：\n聯絡人：\n想合作的產品：";
    $("cs-msg").dispatchEvent(new Event("input"));
  });
})();
