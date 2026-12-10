// Adds a "Home" link to the QSP portal, the hosted service.
(function () {
  var buttons = document.querySelector(".left-buttons");
  if (!buttons) { return; }
  var a = document.createElement("a");
  a.href = "https://qspradio.top/";
  a.className = "icon-button";
  a.title = "QSP portal";
  a.setAttribute("aria-label", "QSP portal");
  a.textContent = "Home";
  a.style.cssText = "padding:0 8px;font-weight:600;text-decoration:none;display:inline-flex;align-items:center";
  buttons.appendChild(a);
})();
