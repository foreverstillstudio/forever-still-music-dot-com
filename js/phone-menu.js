(function () {
  var open = document.getElementById('phoneMenuOpen');
  var menu = document.getElementById('phoneMenu');
  var close = document.getElementById('phoneMenuClose');
  if (!open || !menu || !close) return;
  function set(on) {
    menu.classList.toggle('open', on);
    open.setAttribute('aria-expanded', String(on));
    (on ? close : open).focus();
  }
  open.addEventListener('click', function () { set(true); });
  close.addEventListener('click', function () { set(false); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); open.setAttribute('aria-expanded', 'false'); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) set(false); });
})();
