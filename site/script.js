/* =======================
   Bhavya Ramesh — script
   ======================= */

(() => {
  /* ---------- Lenis smooth scroll ---------- */
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })();
  }

  /* ---------- Nav state on scroll ---------- */
  const nav = document.getElementById('nav');
  function onScroll(){
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 60);
    nav.classList.toggle('is-hero', y < window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Product gold/silver toggle ---------- */
  document.querySelectorAll('.prodcard').forEach(card => {
    const input = card.querySelector('.toggle__input');
    if (!input) return;
    input.addEventListener('change', () => {
      card.classList.toggle('is-gold', input.checked);
    });
  });

  /* ---------- Hero video graceful fallback ---------- */
  const heroVid = document.querySelector('.hero__video');
  if (heroVid) {
    heroVid.addEventListener('error', () => { heroVid.style.display = 'none'; });
    setTimeout(() => {
      if (!heroVid.readyState) {
        const src = heroVid.querySelector('source');
        if (src && !src.src.endsWith('.mp4')) heroVid.style.display = 'none';
      }
    }, 1000);
  }

  /* ---------- Scroll progress helper ---------- */
  function sectionProgress(el){
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = r.height - vh;          // scrollable distance inside section
    const scrolled = Math.min(Math.max(-r.top, 0), total);
    return total > 0 ? scrolled / total : 0;
  }

  /* ---------- ARCHIVE: scroll-driven 3-state ---------- */
  const archive = document.getElementById('archive');
  if (archive) {
    const dots = archive.querySelectorAll('.archive__dots span');
    const STATES = 3;

    function tickArchive(){
      const p = sectionProgress(archive);             // 0…1 across whole section
      // map progress to discrete states with smooth thresholds
      let state;
      if (p < 0.33) state = 0;
      else if (p < 0.7) state = 1;
      else state = 2;

      for (let i = 0; i < STATES; i++) {
        archive.classList.toggle(`is-state-${i}`, i === state);
        if (dots[i]) dots[i].classList.toggle('is-on', i === state);
      }
    }
    window.addEventListener('scroll', tickArchive, { passive: true });
    tickArchive();
  }

  /* ---------- HIGHLIGHTS: scroll-pinned, lotus constant ---------- */
  const hl = document.getElementById('hl');
  if (hl) {
    const panels = hl.querySelectorAll('.hl__panel');
    const dots = hl.querySelectorAll('.hl__dots span');
    const N = panels.length;

    function tickHl(){
      const p = sectionProgress(hl);
      // Divide [0,1] into N equal buckets, each panel active during its bucket
      const idx = Math.min(N - 1, Math.floor(p * N + 0.0001));
      panels.forEach((panel, i) => panel.classList.toggle('is-active', i === idx));
      dots.forEach((d, i)     => d.classList.toggle('is-on',  i === idx));

      // lotus stays constant but travels to the active panel (CSS positions per .is-pN)
      for (let i = 0; i < N; i++) hl.classList.toggle(`is-p${i}`, i === idx);
    }
    window.addEventListener('scroll', tickHl, { passive: true });
    tickHl();
  }

})();
