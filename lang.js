// Chọn ngôn ngữ trang: nhớ lựa chọn của người xem; lần đầu theo ngôn ngữ trình duyệt (tiếng Việt → vi, còn lại → en)
(function () {
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "").toLowerCase().indexOf("vi") === 0 ? "vi" : "en");
  function apply(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    var b = document.getElementById("langBtn");
    if (b) b.textContent = l === "vi" ? "🌐 English" : "🌐 Tiếng Việt";
    var t = root.getAttribute("data-title-" + l);
    if (t) document.title = t;
  }
  apply(lang);
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    var b = document.getElementById("langBtn");
    if (b) b.addEventListener("click", function () {
      lang = lang === "vi" ? "en" : "vi";
      try { localStorage.setItem("lang", lang); } catch (e) {}
      apply(lang);
    });
  });
})();
