const startPhoto = 1;
const totalPhotos = 22;
const grid = document.getElementById('gallery');
const box = document.getElementById('lightbox');
const boxImg = document.getElementById('lbImg');
let current = startPhoto;

function openPhoto(num) {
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
  if (current > totalPhotos) current = startPhoto;
  if (current < startPhoto) current = totalPhotos;
  openPhoto(current);
}

for (let i = startPhoto; i <= totalPhotos; i++) {
  const item = document.createElement('div');
  item.className = 'photo-card';
  
  const img = document.createElement('img');
  img.src = `${i}.jpg`;
  img.loading = 'lazy';
  img.alt = `Арт-фотография Москва ${i}`;
  
  img.onload = () => {
    if (img.naturalWidth > img.naturalHeight) {
      item.classList.add('is-wide');
    }
  };
  
  item.appendChild(img);
  item.onclick = () => openPhoto(i);
  grid.appendChild(item);
}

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
