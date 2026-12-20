(() => {
 const toggle = document.querySelector('button.ie-menu');
 const links = document.getElementById('ie-links');
 if (!toggle || !links) return;
 const open = () => toggle.getAttribute('aria-expanded') === 'true';
 toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(!open())));
 document.addEventListener('keydown', e => {
   if (e.key === 'Escape' && open()) {
     toggle.setAttribute('aria-expanded', 'false');
     toggle.focus();
   }
 });
 document.addEventListener('click', e => {
   if (!toggle.contains(e.target)) toggle.setAttribute('aria-expanded', 'false');
 });
})();