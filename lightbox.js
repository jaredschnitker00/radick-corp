(function () {
  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.innerHTML = `
    <button id="lightbox-close" aria-label="Close">&times;</button>
    <img id="lightbox-img" src="" alt="">
    <div id="lightbox-caption"></div>
  `;
  document.body.appendChild(overlay);

  const lbImg     = document.getElementById('lightbox-img');
  const lbClose   = document.getElementById('lightbox-close');
  const lbCaption = document.getElementById('lightbox-caption');

  function open(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    const filename = decodeURIComponent(src.split('/').pop());
    lbCaption.textContent = filename;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  document.querySelectorAll('.photo-grid img, .team-card-image img, .split-image img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => open(img.src, img.alt));
  });

  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  lbClose.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
