const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.photo-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
    });
  });
});

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
let currentIndex = 0;
let visibleCards = [];

function updateVisibleCards() {
  visibleCards = Array.from(cards).filter(c => c.style.display !== 'none');
}

function openLightbox(index) {
  updateVisibleCards();
  currentIndex = index;
  const card = visibleCards[currentIndex];
  lbImg.src = card.querySelector('img').src;
  lbCaption.textContent = card.querySelector('.photo-title').textContent + ' — ' + card.querySelector('.photo-meta').textContent;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function showNext(dir) {
  currentIndex = (currentIndex + dir + visibleCards.length) % visibleCards.length;
  openLightbox(currentIndex);
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    updateVisibleCards();
    openLightbox(visibleCards.indexOf(card));
  });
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
