function copyFrom(sel, btn) {
  var el = document.querySelector(sel);
  var text = el.value !== undefined ? el.value : (el.innerText || el.textContent || "");
  function selected() {
    if (el.select) { el.select(); }
    else {
      var r = document.createRange();
      r.selectNodeContents(el);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      var old = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = old; }, 1600);
    }).catch(function () {
      selected();
      btn.textContent = "Selected — press Ctrl+C";
    });
  } else {
    selected();
    btn.textContent = "Selected — press Ctrl+C";
  }
}
