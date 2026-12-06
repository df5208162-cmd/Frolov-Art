const seriesData = {
  1: {
    title: 'НАСТЯ',
    photos: ['n1.jpg', 'n2.jpg', 'n3.jpg', 'n4.jpg', 'n5.jpg', 'n6.jpg', 'n7.jpg']
  },
  2: {
    title: 'ПЕТЯ',
    photos: ['p1.jpg', 'p2.jpg', 'p3.jpg', 'p4.jpg', 'p5.jpg', 'p6.jpg', 'p7.jpg', 'p8.jpg']
  },
  all: {
    title: 'ВСЕ РАБОТЫ',
    photos: [
      'n1.jpg', 'n2.jpg', 'n3.jpg', 'n4.jpg', 'n5.jpg', 'n6.jpg', 'n7.jpg',
      'p1.jpg', 'p2.jpg', 'p3.jpg', 'p4.jpg', 'p5.jpg', 'p6.jpg', 'p7.jpg', 'p8.jpg',
      ...Array.from({ length: 22 }, (_, i) => `${i + 1}.jpg`)
    ]
  }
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

// 1. Зацикленная большая карусель на главной странице
const track = document.getElementById('carouselTrack');
if (track) {
  const origSlides = Array.from(track.querySelectorAll('.c-slide'));
  const photos = origSlides.map(s => s.querySelector('img').getAttribute('src'));

  origSlides.slice(0, 4).forEach(slide => {
    track.appendChild(slide.cloneNode(true));
  });

  const allSlides = Array.from(track.querySelectorAll('.c-slide'));
  allSlides.forEach((slide, idx) => {
    slide.onclick = () => openLightbox(photos, idx % photos.length);
  });

  const getStep = () => {
    const first = track.querySelector('.c-slide');
    return first ? first.offsetWidth + 4 : 420;
  };
  const getLoopPoint = () => getStep() * origSlides.length;

  document.getElementById('cNext').onclick = () => {
    const loopPoint = getLoopPoint();
    if (track.scrollLeft >= loopPoint - 10) {
      track.style.scrollBehavior = 'auto';
      track.scrollLeft = 0;
      void track.offsetWidth;
      track.style.scrollBehavior = 'smooth';
    }
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  };

  document.getElementById('cPrev').onclick = () => {
    const loopPoint = getLoopPoint();
    if (track.scrollLeft <= 10) {
      track.style.scrollBehavior = 'auto';
      track.scrollLeft = loopPoint;
      void track.offsetWidth;
      track.style.scrollBehavior = 'smooth';
    }
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  };

  track.addEventListener('scroll', () => {
    const loopPoint = getLoopPoint();
    if (track.scrollLeft >= loopPoint + 5) {
      track.style.scrollBehavior = 'auto';
      track.scrollLeft -= loopPoint;
      track.style.scrollBehavior = 'smooth';
    }
  });
}

// 2. Сетка-галерея 4 фото в ряд на странице серии (series.html)
const seriesGallery = document.getElementById('seriesGallery');
if (seriesGallery) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || '1';
  const info = seriesData[id] || seriesData[1];

  document.getElementById('seriesTitle').textContent = info.title;
  document.title = `${info.title} — ART DM`;

  info.photos.forEach((src, index) => {
    const card = document.createElement('div');
    card.className = 'grid-photo';
    card.innerHTML = `<img src="${src}" loading="lazy" alt="${info.title} ${index + 1}">`;
    card.onclick = () => openLightbox(info.photos, index);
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
