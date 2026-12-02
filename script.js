const cards = document.querySelectorAll('.photo-card');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lbImg.src = cards[currentIndex].querySelector('img').src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function showNext(dir) {
  currentIndex = (currentIndex + dir + cards.length) % cards.length;
  openLightbox(currentIndex);
}

cards.forEach((card, index) => {
  card.addEventListener('click', () => openLightbox(index));
});

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbNext').addEventListener('click', () => showNext(1));
document.getElementById('lbPrev').addEventListener('click', () => showNext(-1));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') showNext(1);
  if (e.key === 'ArrowLeft') showNext(-1);
});
