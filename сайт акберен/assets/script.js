(function(){
  function qs(sel, root){ return (root||document).querySelector(sel); }
  function qsa(sel, root){ return Array.from((root||document).querySelectorAll(sel)); }

  // Mobile nav toggle
  var toggle = qs('.nav-toggle');
  var nav = qs('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', function(){
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Close nav when clicking a link (mobile)
  qsa('.nav-links a').forEach(function(a){
    a.addEventListener('click', function(){
      if (nav && nav.classList.contains('open')) nav.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active link highlighting
  try {
    var path = location.pathname.split('/').pop() || 'index.html';
    qsa('nav a').forEach(function(a){
      var href = a.getAttribute('href');
      if (href === path) a.classList.add('active');
    });
  } catch (e) {}

  // Footer year
  qsa('#year').forEach(function(el){ el.textContent = new Date().getFullYear(); });

  // Privacy updated date if present
  var upd = qs('#updated');
  if (upd) { upd.textContent = new Date().toISOString().slice(0,10); }
})();
