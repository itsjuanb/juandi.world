const editedPhotos = new Set([]);
const titles = {
  ridges: 'ridges & continuity',
  candle: 'green & candle',
  crystals: 'crystals in red',
  bluebasketball: 'blue basketball',
  trackball: 'trackball',
  santatrain: 'santa & co',
  palm: 'palms in the dead of night',
  redcarrito: 'carrito rojo',
  moment: 'a moment in time (slightly paint.NET edited)',
  pinetree: 'Pine & Light',
  bongos: 'Los Bongos',
  anoleleaves: 'Looking Back'
};
const albums = {
  featured: Array.from(document.querySelectorAll('[data-photo]'), link => link.dataset.photo),
  holidays: ['pinetree', 'xmaslightsbg', 'santatrain'],
  mundane: ['bongos', 'ridges', 'bluebasketball', 'trackball', 'redcarrito'],
  moments: ['moment', 'candle', 'crystals'],
  wild: ['anoleleaves', 'palm']
};
const viewer = document.querySelector('#viewer');
const image = document.querySelector('#photo');
const caption = document.querySelector('#caption');
let sequence, position;

function showPhoto(step = 0) {
  position = (position + step + sequence.length) % sequence.length;
  const id = sequence[position];
  const tile = document.querySelector('a[href="photos/' + id + '.png"] img');
  image.alt = tile?.alt || descriptions[id] || titles[id];
  image.src = 'photos/' + id + '.png';
  caption.textContent = titles[id] + (editedPhotos.has(id) ? ' · edited' : '');
}

document.querySelectorAll('[data-photo], [data-album]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    sequence = albums[link.dataset.album || 'featured'];
    position = link.dataset.photo ? sequence.indexOf(link.dataset.photo) : 0;
    showPhoto();
    viewer.showModal();
  });
});
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.prev').onclick = () => showPhoto(-1);
viewer.querySelector('.next').onclick = () => showPhoto(1);
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    showPhoto(e.key === 'ArrowLeft' ? -1 : 1);
  }
});
let start;
image.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
image.addEventListener('touchcancel', () => { start = null; });
image.addEventListener('touchend', e => {
  if (!start) return;
  const deltaX = e.changedTouches[0].clientX - start.clientX;
  const deltaY = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(deltaX) > Math.max(44, Math.abs(deltaY)*1.5)) showPhoto(deltaX < 0 ? 1 : -1);
  start = null;
}, {passive:true});
