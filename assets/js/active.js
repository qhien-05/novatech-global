(function () {
  var path = location.pathname.replace(/\\/g,'/');
  var page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  if (!page || page === '/') page = 'index.html';

  var links = document.querySelectorAll('.site-header .nav a[href]');
  links.forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === page) {
      a.classList.add('active');
      a.setAttribute('aria-current','page');
    } else {
      a.classList.remove('active');
      a.removeAttribute('aria-current');
    }
  });
})();
