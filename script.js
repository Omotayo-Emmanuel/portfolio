(function () {
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  function close() { if (menu) { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } }
  if (btn && menu) {
    btn.addEventListener('click', function () {
      btn.setAttribute('aria-expanded', menu.classList.toggle('open'));
    });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  // Shared footer: one template for every page. Each page has <footer id="contact" data-root="./"> (or "../").
  var ft = document.getElementById('contact');
  if (ft && ft.hasAttribute('data-root')) {
    var r = ft.getAttribute('data-root'), mail = 'mailto:emmanuelomotayo720@gmail.com';
    ft.innerHTML = '<div class="wrap">' +
      '<div class="footer-cta"><div class="cta"><h2>Let\u2019s work together</h2>' +
      '<p>Have a data science or machine learning project in mind? Send me an email.</p></div>' +
      '<a class="btn btn-primary" href="' + mail + '">Email Me</a></div>' +
      '<div class="footer-bar">' +
      '<p class="copy">\u00A9 <span id="yr">2026</span> Omotayo Emmanuel Ayomide</p>' +
      '<nav class="footer-nav" aria-label="Footer"><a href="' + r + 'index.html#home">Home</a><a href="' + r + 'index.html#projects">Projects</a><a href="' + r + 'index.html#skills">Skills</a><a href="' + r + 'index.html#about">About</a></nav>' +
      '<ul class="social">' +
      '<li><a href="https://www.linkedin.com/in/emmauel-ayomide" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg></a></li>' +
      '<li><a href="https://github.com/Omotayo-Emmanuel" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg></a></li>' +
      '<li><a href="' + mail + '" aria-label="Email emmanuelomotayo720@gmail.com"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.4 2L12 12.6 19.6 7z"/></svg></a></li>' +
      '</ul></div></div>';
  }
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
  // Highlight the nav link for the section currently in view
  var links = Array.prototype.slice.call(document.querySelectorAll('#menu a[href^="#"]'));
  if ('IntersectionObserver' in window && links.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
  }
})();
