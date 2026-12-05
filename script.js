const seriesData = {
  1: { title: 'СЕРИЯ I', start: 1, end: 7 },
  2: { title: 'СЕРИЯ II', start: 8, end: 15 },
  3: { title: 'СЕРИЯ III', start: 16, end: 22 },
  all: { title: 'ВСЕ РАБОТЫ', start: 1, end: 22 }
};

const box = document.getElementById('lightbox');
const boxImg = document.getElementById('lbImg');
let currentList = [];
let currentIndex = 0;

function openLightbox(list, index) {
  currentList = list;
  currentIndex = index;
  boxImg.src = currentList[currentIndex];
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  box.classList.remove('open');
  document.body.style.overflow = '';
}

function stepLightbox(dir) {
  if (!currentList.length) return;
  currentIndex = (currentIndex + dir + currentList.length) % currentList.length;
  boxImg.src = currentList[currentIndex];
}

// 1. Управление каруселью на главной странице
const track = document.getElementById('carouselTrack');
if (track) {
  const slides = Array.from(track.querySelectorAll('.c-slide'));
  const photos = slides.map(s => s.querySelector('img').getAttribute('src'));

  slides.forEach((slide, idx) => {
    slide.onclick = () => openLightbox(photos, idx);
  });

  document.getElementById('cPrev').onclick = () => {
    const step = track.clientWidth / (window.innerWidth > 860 ? 3 : 1);
    track.scrollBy({ left: -step, behavior: 'smooth' });
  };

  document.getElementById('cNext').onclick = () => {
    const step = track.clientWidth / (window.innerWidth > 860 ? 3 : 1);
    track.scrollBy({ left: step, behavior: 'smooth' });
  };
}

// 2. Страница конкретной серии (series.html)
const seriesGallery = document.getElementById('seriesGallery');
if (seriesGallery) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || '1';
  const info = seriesData[id] || seriesData[1];

  document.getElementById('seriesTitle').textContent = info.title;
  document.title = `${info.title} — THRASH FD`;

  const photos = [];
  for (let i = info.start; i <= info.end; i++) {
    photos.push(`${i}.jpg`);
  }

  photos.forEach((src, index) => {
    const card = document.createElement('div');
    card.className = 'series-photo';
    const img = document.createElement('img');
    img.src = src;
    img.loading = 'lazy';
    img.onload = () => {
      if (img.naturalWidth > img.naturalHeight) {
        card.classList.add('is-wide');
      }
    };
    card.appendChild(img);
    card.onclick = () => openLightbox(photos, index);
    seriesGallery.appendChild(card);
  });
}

if (document.getElementById('lbClose')) document.getElementById('lbClose').onclick = closeLightbox;
if (document.getElementById('lbPrev')) document.getElementById('lbPrev').onclick = () => stepLightbox(-1);
if (document.getElementById('lbNext')) document.getElementById('lbNext').onclick = () => stepLightbox(1);
if (box) box.onclick = (e) => { if (e.target === box) closeLightbox(); };

document.addEventListener('keydown', (e) => {
  if (!box || !box.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});

document.querySelectorAll('a[href*="t.me"]').forEach(link => {
  link.href = 'https://' + 't.me/' + 'F0sce_dop';
});
