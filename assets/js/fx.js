/* =========================================================
   動態效果開關（2026-12-12 從「動態效果 30 選」挑的 11 個）
   ---------------------------------------------------------
   不要哪個效果：把編號寫進下面的 OFF，例如 var OFF = [4, 29];
   全部關掉：var OFF = "all";
   樣式在 assets/css/fx.css，每個效果都用 .fx-編號 開頭。
   預覽小技巧：網址後面加 ?fx=show 會在畫面上標出效果編號；
   加 ?fx=off 看全部關掉的樣子；加 ?fx=on 恢復。
   ========================================================= */
var FX = {
  1:  "名字逐字浮現（首頁大圖的「王信傑」）",
  2:  "標題黃線劃出（每個區塊標題、各頁大標）",
  4:  "黃色幕簾揭開照片（首頁簡介照、關於頁照片）",
  12: "打字機標語（首頁大圖標語）",
  13: "文字填滿黃色（「全國跑酷大賽冠軍」）",
  14: "照片一張張彈出（首頁照片集錦）",
  16: "大圖慢慢推近（首頁大圖）",
  17: "照片翻面出現（作品頁照片牆）",
  18: "按鈕黃色滑入（全站按鈕，滑鼠移過去）",
  21: "全螢幕黃色選單（手機選單）",
  29: "底片顆粒感（首頁大圖）"
};
var OFF = [];

(function () {
  var root = document.documentElement;
  var q = (location.search.match(/[?&]fx=([a-z]+)/) || [])[1];
  try {
    if (q === "show" || q === "off") sessionStorage.setItem("fx", q);
    if (q === "on") sessionStorage.removeItem("fx");
    q = sessionStorage.getItem("fx") || q;
  } catch (e) {}
  var allOff = OFF === "all" || q === "off";
  var on = {};
  Object.keys(FX).forEach(function (n) {
    if (allOff || OFF.indexOf(+n) > -1) return;
    on[n] = true;
    root.classList.add("fx-" + n);
  });
  window.FX_ON = on;

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  ready(function () {
    /* 1 名字逐字浮現 */
    if (on[1]) {
      var h1 = document.querySelector(".hero h1");
      if (h1) {
        var txt = h1.textContent.trim();
        h1.setAttribute("aria-label", txt);
        h1.innerHTML = txt.split("").map(function (c, i) {
          return '<span class="fx1-c" aria-hidden="true" style="animation-delay:' + (0.15 + i * 0.12) + 's">' + c + "</span>";
        }).join("");
      }
    }
    /* 12 打字機標語 */
    if (on[12]) {
      var tg = document.querySelector(".hero .tagline");
      if (tg) {
        var full = tg.textContent.trim();
        tg.setAttribute("aria-label", full);
        tg.innerHTML = '<span class="fx12-live" aria-hidden="true"><span class="fx12-t"></span><span class="fx12-cur"></span></span><span class="fx12-ghost" aria-hidden="true">' + full + "</span>";
        var out = tg.querySelector(".fx12-t"), i = 0;
        setTimeout(function () {
          var t = setInterval(function () {
            out.textContent = full.slice(0, ++i);
            if (i >= full.length) { clearInterval(t); setTimeout(function () { tg.classList.add("fx12-done"); }, 1200); }
          }, 85);
        }, on[1] ? 700 : 200);
      }
    }
    /* 滑到才播：2、4、13 */
    var sel = [];
    if (on[2]) sel.push(".sh h2", ".page-head h1");
    if (on[4]) sel.push(".intro-pic", ".about-pic");
    if (on[13]) sel.push(".hl");
    if (sel.length) {
      var els = document.querySelectorAll(sel.join(","));
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("fx-go"); io.unobserve(e.target); } });
        }, { threshold: 0.35 });
        Array.prototype.forEach.call(els, function (el) { io.observe(el); });
      } else {
        Array.prototype.forEach.call(els, function (el) { el.classList.add("fx-go"); });
      }
    }
    /* 21 全螢幕黃色選單：打開時鎖住背景捲動 */
    if (on[21]) {
      var mb = document.querySelector(".menu-btn"), nl = document.getElementById("nav-links");
      if (mb && nl) mb.addEventListener("click", function () {
        root.classList.toggle("fx-menu-open", nl.classList.contains("is-open"));
      });
    }
    /* ?fx=show：標出效果編號 */
    if (q === "show") {
      var where = [
        [1, ".hero h1", "in"], [12, ".hero .tagline", "before"], [16, ".hero", "before"], [29, ".hero", "before"],
        [2, ".sh h2, .page-head h1", "in"], [4, ".intro-pic, .about-pic", "in"], [13, ".hl", "in"],
        [14, ".photo-grid:not(.wall)", "before"], [17, ".photo-grid.wall", "before"],
        [18, ".btn, .btn-line", "in"], [21, ".menu-btn", "before"]
      ];
      setTimeout(function () {
        where.forEach(function (w) {
          Array.prototype.forEach.call(document.querySelectorAll(w[1]), function (el) {
            var tag = document.createElement("span");
            tag.className = "fx-tag" + (on[w[0]] ? "" : " is-off");
            tag.textContent = "效果 " + w[0] + (on[w[0]] ? "" : "（關）");
            if (w[2] === "in") el.insertBefore(tag, el.firstChild); else el.parentNode.insertBefore(tag, el);
          });
        });
      }, 300);
    }
  });
})();
