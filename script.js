const startPhoto = 1;
const totalPhotos = 22;
const grid = document.getElementById('gallery');
const box = document.getElementById('lightbox');
const boxImg = document.getElementById('lbImg');

let rangeStart = startPhoto;
let rangeEnd = totalPhotos;
let current = startPhoto;

function openPhoto(num, min = startPhoto, max = totalPhotos) {
  rangeStart = min;
  rangeEnd = max;
  current = num;
  boxImg.src = `${current}.jpg`;
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePhoto() {
  box.classList.remove('open');
  document.body.style.overflow = '';
}

function stepPhoto(dir) {
  current += dir;
  if (current > rangeEnd) current = rangeStart;
  if (current < rangeStart) current = rangeEnd;
  boxImg.src = `${current}.jpg`;
}

for (let i = startPhoto; i <= totalPhotos; i++) {
  const item = document.createElement('div');
  item.className = 'photo-card';
  
  const img = document.createElement('img');
  img.src = `${i}.jpg`;
  img.loading = 'lazy';
  img.alt = `Арт-фотография Москва ${i}`;
  
  item.appendChild(img);
  item.onclick = () => openPhoto(i, startPhoto, totalPhotos);
  grid.appendChild(item);
}

// Клик по карточке серии открывает просмотр именно этой серии
document.querySelectorAll('.series-card').forEach(card => {
  card.addEventListener('click', () => {
    const s = Number(card.dataset.start);
    const e = Number(card.dataset.end);
    openPhoto(s, s, e);
  });
});

document.getElementById('lbClose').onclick = closePhoto;
document.getElementById('lbPrev').onclick = () => stepPhoto(-1);
document.getElementById('lbNext').onclick = () => stepPhoto(1);

box.onclick = (e) => {
  if (e.target === box) closePhoto();
};

document.addEventListener('keydown', (e) => {
  if (!box.classList.contains('open')) return;
  if (e.key === 'Escape') closePhoto();
  if (e.key === 'ArrowRight') stepPhoto(1);
  if (e.key === 'ArrowLeft') stepPhoto(-1);
});

document.querySelectorAll('a[href*="t.me"]').forEach(link => {
  link.href = 'https://' + 't.me/' + 'F0sce_dop';
});
