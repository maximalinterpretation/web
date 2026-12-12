/* Menu on small screens, e-mail links, and copy buttons for citations. */
(function () {
  var d = document;

  var btn = d.querySelector('.menu-btn');
  var nav = d.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var mails = d.querySelectorAll('[data-u][data-d]');
  for (var i = 0; i < mails.length; i++) {
    var el = mails[i];
    var addr = el.getAttribute('data-u') + '@' + el.getAttribute('data-d');
    el.textContent = addr;
    if (el.tagName === 'A') el.setAttribute('href', 'mailto:' + addr);
  }

  function select(node) {
    var r = d.createRange();
    r.selectNodeContents(node);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }

  var copies = d.querySelectorAll('[data-copy]');
  for (var j = 0; j < copies.length; j++) {
    copies[j].addEventListener('click', function (e) {
      var b = e.currentTarget;
      var target = d.getElementById(b.getAttribute('data-copy'));
      if (!target) return;
      var text = target.innerText;
      var label = b.textContent;
      var done = function () {
        b.textContent = b.getAttribute('data-done');
        setTimeout(function () { b.textContent = label; }, 1600);
      };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { select(target); });
        } else {
          select(target);
        }
      } catch (err) {
        select(target);
      }
    });
  }
})();
