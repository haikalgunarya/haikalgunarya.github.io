/* ==========================================================
   Light / dark theme switch.
   First visit: follows the visitor's system setting.
   After clicking: the choice is remembered in this browser.
   ========================================================== */
(function () {
  var btn = document.getElementById("theme-switch");
  if (!btn) return;

  function current() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    btn.setAttribute("aria-pressed", theme === "dark");
    btn.setAttribute("title", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  apply(current());
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();
