/* INDOCHIL Full 44-Page Preview Shell (Zero live submissions) */
(function () {
  'use strict';

  // Sticky header shadow
  const header = document.getElementById('proHeader');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // Mobile drawer
  const burger = document.getElementById('proBurger');
  const drawer = document.getElementById('proDrawer');
  const closeBtn = document.getElementById('proDrawerClose');
  if(burger && drawer){burger.setAttribute('aria-controls','proDrawer');burger.setAttribute('aria-expanded','false');new MutationObserver(() => burger.setAttribute('aria-expanded',String(drawer.classList.contains('open')))).observe(drawer,{attributes:true,attributeFilter:['class']});}
  const closeDrawer = () => drawer && drawer.classList.remove('open');
  if (burger && drawer) {
    burger.addEventListener('click', () => drawer.classList.add('open'));
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
  }

  // Safety guard: block ANY accidental live POST to /api/enquiry inside local preview
  const origFetch = window.fetch;
  if (origFetch) {
    window.fetch = function (resource, init) {
      const url = typeof resource === 'string' ? resource : (resource && resource.url) || '';
      if (url.includes('/api/enquiry')) {
        alert('Local Preview Mode: Live enquiry submission is disabled so no test data is sent to indochil.in.');
        return Promise.resolve(new Response(JSON.stringify({ accepted: false, preview: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        }));
      }
      return origFetch.apply(this, arguments);
    };
  }
})();
