/* =========================================================
   手機精簡版的動作（寬度 700px 以下才會執行）
   1. 課程卡、常見問題、教學經歷：收合，點開才看
   2. 合作洽詢：6 個項目變方塊，點了滑出案例和洽詢訊息
   樣式在 assets/css/mobile.css。代表作品在 data.js 的 works 加 svc。
   ========================================================= */
(function () {
  "use strict";
  var DATA = window.SITE_DATA || {};
  var all = function (sel, box) { return Array.prototype.slice.call((box || document).querySelectorAll(sel)); };
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* ---------- 1 收合 ---------- */
  function toggle(box, btn, open) {
    box.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  /* 把標題文字包成按鈕，點了開合 box */
  function foldByTitle(box, title) {
    var btn = make("button", "fold-h");
    btn.type = "button";
    while (title.firstChild) btn.appendChild(title.firstChild);
    title.appendChild(btn);
    box.classList.add("is-fold");
    toggle(box, btn, false);
    btn.addEventListener("click", function () { toggle(box, btn, !box.classList.contains("is-open")); });
  }
  function foldCourses() {
    all(".course").forEach(function (card) {
      var cta = card.querySelector(".btn");
      if (!cta) return;
      var row = make("div", "course-act");
      var btn = make("button", "fold-btn", "看細節");
      btn.type = "button";
      cta.parentNode.insertBefore(row, cta);
      row.appendChild(btn);
      row.appendChild(cta);
      card.classList.add("is-fold");
      function set(open) { toggle(card, btn, open); btn.textContent = open ? "收起" : "看細節"; }
      /* 網址帶 #kids 這類課程名時，直接打開那一張 */
      set("#" + card.id === location.hash);
      btn.addEventListener("click", function () { set(!card.classList.contains("is-open")); });
    });
  }

  /* ---------- 2 合作洽詢 ---------- */
  function source(url) {
    return /youtu/.test(url) ? "YouTube" : /instagram/.test(url) ? "IG" : /facebook/.test(url) ? "FB" : "網頁";
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return Promise.reject();
  }
  function setupSheet(list) {
    var sheet = make("dialog", "sheet");
    if (!sheet.showModal) return;            /* 太舊的瀏覽器：維持原本的長卡片 */
    var profile = DATA.profile || {};

    var top = make("div", "sheet-top"), h2 = make("h2"), x = make("button", "sheet-x", "×");
    h2.id = "sheet-title";
    sheet.setAttribute("aria-labelledby", "sheet-title");
    x.type = "button";
    x.setAttribute("aria-label", "關閉");
    top.appendChild(h2); top.appendChild(x);

    var body = make("div", "sheet-body");
    var foot = make("div", "sheet-foot"), row = make("div", "row2");
    var copy = make("button", "btn btn-ghost", "複製訊息");
    copy.type = "button";
    var line = make("a", "btn", "開 LINE 貼上");
    line.href = profile.line; line.target = "_blank"; line.rel = "noopener";
    var mail = make("a", "mail", "或用 Email 寄出");
    row.appendChild(copy); row.appendChild(line);
    foot.appendChild(row); foot.appendChild(mail);
    sheet.appendChild(top); sheet.appendChild(body); sheet.appendChild(foot);
    document.body.appendChild(sheet);

    var msgBox;
    function open(art, name) {
      var key = art.getAttribute("data-svc");
      h2.textContent = name;
      body.textContent = "";
      all("p", art).forEach(function (p) { body.appendChild(p.cloneNode(true)); });

      var works = (DATA.works || []).filter(function (w) { return w.svc === key && w.url; });
      if (works.length || key === "group") {
        body.appendChild(make("h3", "", key === "group" ? "教學經歷" : "代表作品"));
        var ul = make("ul", "sheet-works");
        if (key === "group") works = [{ title: "看完整教學經歷", url: "courses.html#teaching", src: "課程頁" }];
        works.forEach(function (w) {
          var li = make("li"), a = make("a");
          a.href = w.url;
          if (!w.src) { a.target = "_blank"; a.rel = "noopener"; }
          a.appendChild(make("span", "", w.title));
          a.appendChild(make("span", "src", w.src || source(w.url)));
          li.appendChild(a); ul.appendChild(li);
        });
        body.appendChild(ul);
      }

      var msg = "您好，我想洽詢「" + name + "」。\n公司／單位：\n預計時間：\n預算範圍：\n需求說明：";
      body.appendChild(make("h3", "", "洽詢訊息"));
      msgBox = make("p", "sheet-msg", msg);
      body.appendChild(msgBox);
      mail.href = "mailto:" + profile.email + "?subject=" + encodeURIComponent("【合作洽詢】" + name) + "&body=" + encodeURIComponent(msg);
      copy.textContent = "複製訊息";

      sheet.showModal();
      body.scrollTop = 0;
      document.documentElement.classList.add("sheet-lock");
    }

    copy.addEventListener("click", function () {
      copyText(msgBox.textContent).then(function () { copy.textContent = "已複製"; }, function () {
        /* 不能自動複製時：幫他選好文字，長按就能複製 */
        var r = document.createRange();
        r.selectNodeContents(msgBox);
        var s = window.getSelection();
        s.removeAllRanges(); s.addRange(r);
        msgBox.scrollIntoView({ block: "center" });
        copy.textContent = "請長按複製";
      });
    });
    x.addEventListener("click", function () { sheet.close(); });
    sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
    sheet.addEventListener("close", function () { document.documentElement.classList.remove("sheet-lock"); });

    list.classList.add("is-tiles");
    all("article", list).forEach(function (art) {
      var h3 = art.querySelector("h3"), name = h3.textContent;
      var btn = make("button", "svc-open", name);
      btn.type = "button";
      btn.setAttribute("aria-haspopup", "dialog");
      h3.textContent = "";
      h3.appendChild(btn);
      btn.addEventListener("click", function () { open(art, name); });
    });
  }

  /* ---------- 只在手機執行一次 ---------- */
  var mq = window.matchMedia("(max-width: 700px)");
  var done = false;
  function run() {
    if (done || !mq.matches) return;
    done = true;
    foldCourses();
    all(".faq li").forEach(function (li) { foldByTitle(li, li.querySelector(".q")); });
    all(".teach-group").forEach(function (g) { foldByTitle(g, g.querySelector("h3")); });
    var svc = document.querySelector(".svc");
    if (svc) setupSheet(svc);
    /* 收合後頁面變短，重新對準網址的 #位置 */
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
  run();
  if (mq.addEventListener) mq.addEventListener("change", run);
})();
