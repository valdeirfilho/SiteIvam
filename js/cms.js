const CMS_STORAGE_KEY = 'abidias_instrumentos';
const CMS_PASSWORD_KEY = 'abidias_cms_password';

const defaultInstruments = [
  { id: crypto.randomUUID(), category: 'Elétricos', name: 'Guitarras', image: 'assets/img/portfolio/thumbnails/1.jpg', fullImage: 'assets/img/portfolio/fullsize/1.jpg' },
  { id: crypto.randomUUID(), category: 'Elétricos', name: 'Contrabaixos', image: 'assets/img/portfolio/thumbnails/2.jpg', fullImage: 'assets/img/portfolio/fullsize/2.jpg' },
  { id: crypto.randomUUID(), category: 'Elétroacústicos', name: 'Violões', image: 'assets/img/portfolio/thumbnails/7.jpg', fullImage: 'assets/img/portfolio/fullsize/7.jpg' },
  { id: crypto.randomUUID(), category: 'Elétroacústicos', name: 'Violas', image: 'assets/img/portfolio/thumbnails/4.jpg', fullImage: 'assets/img/portfolio/fullsize/4.jpg' },
  { id: crypto.randomUUID(), category: 'Acessórios', name: 'Cases e Bags', image: 'assets/img/portfolio/thumbnails/5.jpg', fullImage: 'assets/img/portfolio/fullsize/5.jpg' },
  { id: crypto.randomUUID(), category: 'Consertos', name: 'Manutenção', image: 'assets/img/portfolio/thumbnails/6.jpg', fullImage: 'assets/img/portfolio/fullsize/6.jpg' },
];

function getInstruments() {
  const saved = localStorage.getItem(CMS_STORAGE_KEY);
  if (!saved) return defaultInstruments;
  try { return JSON.parse(saved); } catch { return defaultInstruments; }
}

function saveInstruments(items) {
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(items));
}

function renderPortfolio() {
  const container = document.getElementById('portfolio-grid');
  if (!container) return;
  const items = getInstruments();
  container.innerHTML = items.map(item => `
  <div class="col-lg-4 col-sm-6" data-id="${item.id}">
    <a class="portfolio-box" href="${item.fullImage}" title="${item.name}">
      <img class="img-fluid" src="${item.image}" alt="${item.name}" />
      <div class="portfolio-box-caption">
        <div class="project-category text-white-50">${item.category}</div>
        <div class="project-name">${item.name}</div>
      </div>
    </a>
  </div>`).join('');

  new SimpleLightbox({ elements: '#portfolio a.portfolio-box' });
}

function isAuthenticated() {
  const pwd = localStorage.getItem(CMS_PASSWORD_KEY);
  return pwd && sessionStorage.getItem('abidias_cms_ok') === '1';
}

function authenticate(password) {
  const savedPassword = localStorage.getItem(CMS_PASSWORD_KEY) || 'abidias123';
  if (password === savedPassword) {
    sessionStorage.setItem('abidias_cms_ok', '1');
    return true;
  }
  return false;
}

function updateAdminList() {
  const list = document.getElementById('cms-list');
  if (!list) return;
  list.innerHTML = getInstruments().map(item => `<li class="list-group-item d-flex justify-content-between align-items-center">
    <span><strong>${item.name}</strong> <small class="text-muted">(${item.category})</small></span>
    <button class="btn btn-sm btn-outline-danger" data-delete="${item.id}">Excluir</button>
  </li>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();

  document.getElementById('cms-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('cms-password').value;
    if (!authenticate(password)) return alert('Senha inválida');
    document.getElementById('cms-login').classList.add('d-none');
    document.getElementById('cms-panel').classList.remove('d-none');
    updateAdminList();
  });

  document.getElementById('cms-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const items = getInstruments();
    items.unshift({
      id: crypto.randomUUID(),
      category: form.category.value,
      name: form.name.value,
      image: form.image.value,
      fullImage: form.fullImage.value || form.image.value,
    });
    saveInstruments(items);
    form.reset();
    updateAdminList();
    renderPortfolio();
  });

  document.getElementById('cms-list')?.addEventListener('click', (e) => {
    if (!e.target.dataset.delete) return;
    const items = getInstruments().filter(i => i.id !== e.target.dataset.delete);
    saveInstruments(items);
    updateAdminList();
    renderPortfolio();
  });

  document.getElementById('cms-open')?.addEventListener('click', () => {
    if (isAuthenticated()) {
      document.getElementById('cms-login').classList.add('d-none');
      document.getElementById('cms-panel').classList.remove('d-none');
      updateAdminList();
    }
  });
});
