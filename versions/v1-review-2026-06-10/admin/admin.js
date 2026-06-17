(function () {
  var menus = document.querySelectorAll('.sidebar-menu');
  if (!menus.length) return;

  menus.forEach(function (menu) {
    var toggle = menu.querySelector('.sidebar-menu-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    if (menu.querySelector('.sidebar-link.active')) {
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
})();
