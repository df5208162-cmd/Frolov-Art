const seriesList = [
  {
    id: '1',
    title: 'НАСТЯ',
    cover: 'n6.jpg',
    photos: ['n1.jpg', 'n2.jpg', 'n3.jpg', 'n4.jpg', 'n5.jpg', 'n6.jpg', 'n7.jpg']
  },
  {
    id: '2',
    title: 'ПЕТЯ',
    cover: 'p1.jpg',
    photos: ['p1.jpg', 'p2.jpg', 'p3.jpg', 'p4.jpg', 'p5.jpg', 'p6.jpg', 'p7.jpg', 'p8.jpg']
  },
  {
    id: '3',
    title: 'ПЕТЯ & АЛИНА',
    cover: 'pa3.jpg',
    photos: ['pa1.jpg', 'pa2.jpg', 'pa3.jpg', 'pa4.jpg', 'pa5.jpg', 'pa6.jpg', 'pa7.jpg', 'pa8.jpg', 'pa9.jpg', 'pa10.jpg']
  },
  {
    id: '4',
    title: 'АНГЕЛ',
    cover: 'an4.jpg',
    photos: ['an1.jpg', 'an2.jpg', 'an3.jpg', 'an4.jpg', 'an5.jpg', 'an6.jpg', 'an7.jpg', 'an8.jpg', 'an9.jpg']
  },
  {
    id: '5',
    title: 'БОЯРЕ',
    cover: 'bo2.jpg',
    photos: ['bo1.jpg', 'bo2.jpg', 'bo3.jpg', 'bo4.jpg', 'bo5.jpg', 'bo6.jpg', 'bo7.jpg', 'bo8.jpg', 'bo9.jpg', 'bo10.jpg', 'bo11.jpg']
  },
  {
    id: '6',
    title: 'ДАНЯ',
    cover: 'da1.jpg',
    photos: ['da1.jpg', 'da2.jpg', 'da3.jpg', 'da4.jpg', 'da5.jpg', 'da6.jpg', 'da7.jpg', 'da8.jpg']
  }
];

const seriesData = {
  1: seriesList[0],
  2: seriesList[1],
  3: seriesList[2],
  4: seriesList[3],
  5: seriesList[4],
  6: seriesList[5],
  all: {
    title: 'ПОРТФОЛИО',
    photos: [
      ...seriesList[0].photos,
      ...seriesList[1].photos,
      ...seriesList[2].photos,
      ...seriesList[3].photos,
      ...seriesList[4].photos,
      ...seriesList[5].photos,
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

// 1. Бесконечная двусторонняя карусель на главной странице
const track = document.getElementById('carouselTrack');
if (track) {
  const origSlides = Array.from(track.querySelectorAll('.c-slide'));
  const photos = origSlides.map(s => s.querySelector('img').getAttribute('src'));

  const leftClones = origSlides.map(s => s.cloneNode(true));
  leftClones.reverse().forEach(clone => track.insertBefore(clone, track.firstChild));

  const rightClones = origSlides.map(s => s.cloneNode(true));
  rightClones.forEach(clone => track.appendChild(clone));

  const allSlides = Array.from(track.querySelectorAll('.c-slide'));
  allSlides.forEach((slide, idx) => {
    slide.onclick = () => openLightbox(photos, idx % photos.length);
  });

  const getBlockWidth = () => rightClones[0].offsetLeft - origSlides[0].offsetLeft;
  const getStep = () => origSlides[0].offsetWidth + 6;

  const initPosition = () => {
    const w = getBlockWidth();
    if (w > 0) track.scrollLeft = w;
  };

  window.addEventListener('load', initPosition);
  initPosition();

  let isResetting = false;
  track.addEventListener('scroll', () => {
    if (isResetting) return;
    const w = getBlockWidth();
    if (w <= 0) return;

    if (track.scrollLeft >= w * 2 - 10) {
      isResetting = true;
      track.scrollLeft -= w;
      requestAnimationFrame(() => { isResetting = false; });
    } else if (track.scrollLeft <= 10) {
      isResetting = true;
      track.scrollLeft += w;
      requestAnimationFrame(() => { isResetting = false; });
    }
  });

  document.getElementById('cNext').onclick = () => {
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  };

  document.getElementById('cPrev').onclick = () => {
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  };
}

// 2. Страница всех серий (id=list) или конкретной серии (id=1..6, id=all)
const seriesGallery = document.getElementById('seriesGallery');
if (seriesGallery) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || '1';
  const titleEl = document.getElementById('seriesTitle');
  const tagEl = document.getElementById('seriesTag');
  const backBtn = document.getElementById('allSeriesBackBtn');

  if (id === 'list') {
    if (tagEl) tagEl.textContent = 'КАТАЛОГ ИСТОРИЙ';
    titleEl.textContent = 'ВСЕ СЕРИИ';
    document.title = 'Все серии — ART DM';
    if (backBtn) {
      backBtn.href = 'index.html';
      backBtn.textContent = '← НА ГЛАВНУЮ';
    }

    seriesGallery.className = 'series-editorial-grid';
    seriesGallery.style.maxWidth = '1180px';
    seriesGallery.style.margin = '0 auto';
    seriesGallery.style.padding = '0 24px';

    seriesList.forEach(item => {
      const card = document.createElement('a');
      card.href = `series.html?id=${item.id}`;
      card.className = 'series-card-v2';
      card.innerHTML = `
        <div class="series-img-wrap"><img src="${item.cover}" alt="${item.title}"></div>
        <div class="series-caption-row"><h3>${item.title}</h3></div>
        <div class="series-btn-row"><span class="btn-outline-sm">СМОТРЕТЬ</span></div>
      `;
      seriesGallery.appendChild(card);
    });
  } else {
    const info = seriesData[id] || seriesData[1];
    titleEl.textContent = info.title;
    document.title = `${info.title} — ART DM`;

    info.photos.forEach((src, index) => {
      const card = document.createElement('div');
      card.className = 'grid-photo';
      card.innerHTML = `<img src="${src}" loading="lazy" alt="${info.title} ${index + 1}">`;
      card.onclick = () => openLightbox(info.photos, index);
      seriesGallery.appendChild(card);
    });
  }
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
