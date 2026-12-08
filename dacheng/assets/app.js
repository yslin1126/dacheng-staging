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


/* Copy full body (rich text): text/html + text/plain via ClipboardItem; fallback select hidden contenteditable + execCommand('copy'). */
(function () {
  var btn = document.getElementById('copy-full-body');
  if (!btn) return;
  var status = document.getElementById('copy-body-status');
  var src = document.getElementById('body-rich-source');
  var plainEl = document.getElementById('body-plain-source');

  function bodyHtml() { return src.innerHTML.trim(); }
  function bodyPlain() { return plainEl.value; }

  function show(ok, msg) {
    btn.classList.remove('ok', 'fail');
    status.classList.remove('ok', 'fail');
    btn.classList.add(ok ? 'ok' : 'fail');
    status.classList.add(ok ? 'ok' : 'fail');
    btn.textContent = ok ? 'Copied ✓' : 'Copy full body (rich text)';
    status.textContent = msg;
    clearTimeout(show.t);
    show.t = setTimeout(function () {
      btn.classList.remove('ok', 'fail');
      btn.textContent = 'Copy full body (rich text)';
    }, 6000);
  }

  function fallbackCopy() {
    // Keep the clipboard HTML identical to body.html: Chrome's selection copy would add computed inline styles.
    var onCopy = function (e) {
      if (!e.clipboardData) return;
      e.clipboardData.setData('text/html', bodyHtml());
      e.clipboardData.setData('text/plain', bodyPlain());
      e.preventDefault();
    };
    document.addEventListener('copy', onCopy, true);
    var sel = window.getSelection();
    var saved = sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
    var ok = false;
    try {
      src.focus({ preventScroll: true });
      var r = document.createRange();
      r.selectNodeContents(src);
      sel.removeAllRanges();
      sel.addRange(r);
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.removeEventListener('copy', onCopy, true);
    sel.removeAllRanges();
    if (saved) sel.addRange(saved);
    return ok;
  }

  btn.addEventListener('click', function () {
    var rich = false;
    if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) {
      var item;
      try {
        item = new ClipboardItem({
          'text/html': new Blob([bodyHtml()], { type: 'text/html' }),
          'text/plain': new Blob([bodyPlain()], { type: 'text/plain' })
        });
      } catch (e) { item = null; }
      if (item) {
        navigator.clipboard.write([item]).then(function () {
          show(true, 'Copied ✓ Rich-text body is on the clipboard (HTML + plain text).');
        }).catch(function () {
          if (fallbackCopy()) show(true, 'Copied ✓ Rich-text body is on the clipboard (fallback).');
          else show(false, 'Copy failed. Open the body-only page, then press Ctrl+A and Ctrl+C.');
        });
        return;
      }
    }
    rich = fallbackCopy();
    if (rich) show(true, 'Copied ✓ Rich-text body is on the clipboard (fallback).');
    else show(false, 'Copy failed. Open the body-only page, then press Ctrl+A and Ctrl+C.');
  });
})();
