const STORAGE_KEY = 'abidias_cms_instruments_v2';

const form = document.getElementById('instrument-form');
const table = document.getElementById('instruments-table');
const clearButton = document.getElementById('clear-form');

const fields = {
  id: document.getElementById('instrument-id'),
  name: document.getElementById('name'),
  category: document.getElementById('category'),
  price: document.getElementById('price'),
  thumb: document.getElementById('thumb'),
  image: document.getElementById('image'),
  description: document.getElementById('description')
};

const getItems = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
const setItems = (items) => localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

function resetForm() {
  form.reset();
  fields.id.value = '';
}

function render() {
  const items = getItems();
  table.innerHTML = items.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.price || '-'}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" data-edit="${item.id}">Editar</button>
        <button class="btn btn-sm btn-outline-danger" data-delete="${item.id}">Excluir</button>
      </td>
    </tr>
  `).join('');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const items = getItems();
  const payload = {
    id: fields.id.value || crypto.randomUUID(),
    name: fields.name.value.trim(),
    category: fields.category.value.trim(),
    price: fields.price.value.trim(),
    thumb: fields.thumb.value.trim(),
    image: fields.image.value.trim(),
    description: fields.description.value.trim()
  };

  const index = items.findIndex(item => item.id === payload.id);
  if (index >= 0) items[index] = payload;
  else items.unshift(payload);

  setItems(items);
  resetForm();
  render();
});

table.addEventListener('click', (event) => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;
  const items = getItems();

  if (editId) {
    const item = items.find(entry => entry.id === editId);
    if (!item) return;
    fields.id.value = item.id;
    fields.name.value = item.name;
    fields.category.value = item.category;
    fields.price.value = item.price || '';
    fields.thumb.value = item.thumb;
    fields.image.value = item.image;
    fields.description.value = item.description || '';
    return;
  }

  if (deleteId) {
    setItems(items.filter(item => item.id !== deleteId));
    render();
  }
});

clearButton.addEventListener('click', resetForm);

document.getElementById('export-json').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(getItems(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'instrumentos.json';
  anchor.click();
  URL.revokeObjectURL(url);
});

document.getElementById('import-json').addEventListener('change', async (event) => {
  const [file] = event.target.files;
  if (!file) return;
  const content = await file.text();
  const data = JSON.parse(content);
  if (!Array.isArray(data)) throw new Error('JSON inválido');
  setItems(data);
  render();
  event.target.value = '';
});

render();
