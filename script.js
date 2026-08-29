async function loadItems() {
  const container = document.getElementById('item-list');

  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Gagal memuat data.json');
    const data = await res.json();

    container.innerHTML = '';
    data.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'item-card';
      card.innerHTML = `
        <h2>${item.title}</h2>
        <p>${item.description}</p>
        <span class="tag">${item.category}</span>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    container.innerHTML = `
      <p class="error">
        Tidak bisa memuat data.json langsung dari file lokal (dibuka lewat file://).<br>
        Jalankan server lokal dulu, contoh: <code>python -m http.server</code>,
        lalu buka <code>http://localhost:8000</code> di browser.
      </p>`;
  }
}

loadItems();
