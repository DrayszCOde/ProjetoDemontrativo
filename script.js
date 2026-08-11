const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=760&q=90`;
const products = [
  { id: 1, name: 'iPhone 16 Pro', brand: 'iphone', price: 7899, old: 8499, image: image('photo-1510557880182-3d4d3cba35a5'), badge: 'Lançamento' },
  { id: 2, name: 'Galaxy S24 Ultra', brand: 'samsung', price: 5499, old: 5999, image: image('photo-1511707171634-5f897ff02aa9'), badge: 'Mais vendido' },
  { id: 3, name: 'Moto Edge 50 Pro', brand: 'motorola', price: 2699, old: 2999, image: image('photo-1598327105666-5b89351aff97'), badge: 'Oferta' },
  { id: 4, name: 'iPhone 15', brand: 'iphone', price: 4699, old: 5299, image: image('photo-1580910051074-3eb694886505'), badge: 'Oferta' },
  { id: 5, name: 'Galaxy A55 5G', brand: 'samsung', price: 1899, old: 2199, image: image('photo-1523206489230-c012c64b2b48'), badge: 'Frete grátis' },
  { id: 6, name: 'Moto G85 5G', brand: 'motorola', price: 1599, old: 1799, image: image('photo-1605236453806-6ff36851218e'), badge: '' },
  { id: 7, name: 'iPhone 14 Pro', brand: 'iphone', price: 4299, old: 4899, image: image('photo-1556656793-08538906a9f8'), badge: 'Últimas unidades' },
  { id: 8, name: 'Galaxy S23 FE', brand: 'samsung', price: 2999, old: 3399, image: image('photo-1601784551446-20c9e07cdbdb'), badge: '' },
  { id: 9, name: 'Moto Razr 50', brand: 'motorola', price: 4699, old: 4999, image: image('photo-1592899677977-9c10ca588bbd'), badge: 'Novidade' },
  { id: 10, name: 'iPhone 13', brand: 'iphone', price: 3199, old: 3699, image: image('photo-1592750475338-74b7b21085ab'), badge: '' },
  { id: 11, name: 'Capinha MagSafe Clear', brand: 'capinha', price: 89.9, old: 119.9, image: image('photo-1601593346740-925612772716'), badge: '30% OFF' },
  { id: 12, name: 'Capinha Silicone Premium', brand: 'capinha', price: 69.9, old: 89.9, image: image('photo-1585060544812-6b45742d762f'), badge: '' },
  { id: 13, name: 'Película 3D de Vidro', brand: 'pelicula', price: 39.9, old: 59.9, image: image('photo-1611532736579-6b16e2b50449'), badge: 'Leve 2, pague 1' },
  { id: 14, name: 'Película Privacidade', brand: 'pelicula', price: 49.9, old: 69.9, image: image('photo-1580910051074-3eb694886505'), badge: '' },
  { id: 15, name: 'AirPods Pro 2', brand: 'fone', price: 1699, old: 1999, image: image('photo-1600294037681-c80b4cb5b434'), badge: 'Mais vendido' },
  { id: 16, name: 'Galaxy Buds FE', brand: 'fone', price: 399, old: 499, image: image('photo-1505740420928-5e560c06d30e'), badge: 'Oferta' },
  { id: 17, name: 'Carregador Turbo 20W', brand: 'carregador', price: 119.9, old: 149.9, image: image('photo-1583863788434-e58a36330cf0'), badge: 'Oferta' },
  { id: 18, name: 'Cabo USB-C Reforçado', brand: 'cabo', price: 39.9, old: 54.9, image: image('photo-1591290619762-d864217ff409'), badge: '' },
  { id: 19, name: 'Power Bank 10.000 mAh', brand: 'powerbank', price: 149.9, old: 179.9, image: image('photo-1609592806596-bb449f88d677'), badge: 'Mais vendido' },
  { id: 20, name: 'Caixa de Som Bluetooth', brand: 'caixa', price: 189.9, old: 229.9, image: image('photo-1545454675-3531b543be5d'), badge: '' },
  { id: 21, name: 'Suporte Veicular Premium', brand: 'suporte', price: 79.9, old: 99.9, image: image('photo-1616578272361-09bba1f914e1'), badge: '' },
  { id: 22, name: 'Carregador Sem Fio 15W', brand: 'carregador', price: 129.9, old: 159.9, image: image('photo-1591290619618-904f7b5c06d9'), badge: 'Novidade' }
];
let cart = [];
const storeTabs = {
  celulares: { title: 'Celulares em destaque', kicker: 'ESCOLHA O SEU', filters: ['all', 'iphone', 'samsung', 'motorola'] },
  acessorios: { title: 'Acessórios para você', kicker: 'COMPLETE SEU KIT', filters: ['capinha', 'pelicula', 'fone', 'carregador', 'powerbank', 'cabo', 'caixa', 'suporte'] },
  ofertas: { title: 'Ofertas imperdíveis', kicker: 'PREÇOS ESPECIAIS', filters: ['all'] }
};
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const productGrid = document.querySelector('#products');

function renderProducts(filter = 'all') {
  const filtered = filter === 'all' ? products : products.filter(p => p.brand === filter);
  productGrid.innerHTML = filtered.map((p, index) => `<article class="product-card" style="--delay:${index * 55}ms"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.closest('.product-image').classList.add('image-missing')" />${p.badge ? `<span>${p.badge}</span>` : ''}<i>${p.name}</i></div><div class="product-info"><small>${p.brand}</small><h3>${p.name}</h3><div class="price"><strong>${money(p.price)}</strong><del>${money(p.old)}</del></div><button class="add" data-id="${p.id}">Adicionar <b>+</b></button></div></article>`).join('');
}
function setStoreTab(tab) {
  const data = storeTabs[tab];
  document.querySelectorAll('.nav-tab').forEach(button => button.classList.toggle('active', button.dataset.storeTab === tab));
  document.querySelector('#catalog-title').textContent = data.title;
  document.querySelector('#catalog-kicker').textContent = data.kicker;
  document.querySelectorAll('.filter').forEach(button => {
    const visible = tab === 'ofertas' || data.filters.includes(button.dataset.filter);
    button.hidden = !visible;
    button.classList.toggle('active', button.dataset.filter === (tab === 'ofertas' ? 'all' : data.filters[0]));
  });
  const filter = tab === 'ofertas' ? 'all' : data.filters[0];
  if (tab === 'ofertas') {
    productGrid.innerHTML = products.filter(product => product.badge).map((p, index) => `<article class="product-card" style="--delay:${index * 55}ms"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.closest('.product-image').classList.add('image-missing')" />${p.badge ? `<span>${p.badge}</span>` : ''}<i>${p.name}</i></div><div class="product-info"><small>${p.brand}</small><h3>${p.name}</h3><div class="price"><strong>${money(p.price)}</strong><del>${money(p.old)}</del></div><button class="add" data-id="${p.id}">Adicionar <b>+</b></button></div></article>`).join('');
  } else renderProducts(filter);
  document.querySelector('#celulares').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector('#cart-count').textContent = count;
  document.querySelector('#cart-title-count').textContent = `(${count})`;
  document.querySelector('#cart-total').textContent = money(total);
  document.querySelector('#checkout').disabled = !cart.length;
  document.querySelector('#cart-items').innerHTML = cart.length ? cart.map(item => `<div class="cart-item"><img src="${item.image}" alt="${item.name}"/><div><small>${item.brand}</small><h3>${item.name}</h3><strong>${money(item.price)}</strong><div class="quantity"><button data-change="-1" data-id="${item.id}">−</button><span>${item.quantity}</span><button data-change="1" data-id="${item.id}">+</button></div></div><button class="remove" data-remove="${item.id}" aria-label="Remover produto">×</button></div>`).join('') : `<div class="empty"><span>🛍</span><h3>Seu carrinho está vazio</h3><p>Adicione seus produtos favoritos para fazer seu pedido.</p></div>`;
}
function addProduct(id) {
  const product = products.find(p => p.id === id); const inCart = cart.find(p => p.id === id);
  inCart ? inCart.quantity++ : cart.push({ ...product, quantity: 1 });
  renderCart(); showToast();
}
function showToast() { const toast = document.querySelector('#toast'); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
function toggleCart(show) { document.querySelector('#cart-panel').classList.toggle('open', show); document.querySelector('#overlay').classList.toggle('show', show); document.querySelector('#cart-panel').setAttribute('aria-hidden', !show); }

document.addEventListener('click', event => {
  const storeTab = event.target.closest('[data-store-tab]'); if (storeTab) setStoreTab(storeTab.dataset.storeTab);
  const add = event.target.closest('.add'); if (add) addProduct(Number(add.dataset.id));
  const filter = event.target.closest('[data-filter]'); if (filter) { const value = filter.dataset.filter; document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b.dataset.filter === value)); renderProducts(value); document.querySelector('#celulares').scrollIntoView({behavior:'smooth', block:'start'}); }
  if (event.target.closest('#open-cart')) toggleCart(true);
  if (event.target.closest('#close-cart') || event.target.closest('#overlay')) toggleCart(false);
  const change = event.target.closest('[data-change]'); if (change) { const item = cart.find(p => p.id === Number(change.dataset.id)); item.quantity += Number(change.dataset.change); if (!item.quantity) cart = cart.filter(p => p !== item); renderCart(); }
  const remove = event.target.closest('[data-remove]'); if (remove) { cart = cart.filter(p => p.id !== Number(remove.dataset.remove)); renderCart(); }
  if (event.target.closest('[data-accessory]')) { document.querySelector('#acessorios').scrollIntoView({behavior:'smooth'}); }
});
document.querySelector('#checkout').addEventListener('click', () => { const lines = cart.map(p => `• ${p.name} (${p.quantity}x) — ${money(p.price * p.quantity)}`).join('%0A'); const total = money(cart.reduce((s,p) => s + p.price * p.quantity, 0)); window.open(`https://wa.me/5513996885813?text=Olá! Quero fazer este pedido:%0A%0A${lines}%0A%0ATotal: ${total}`, '_blank'); });
window.addEventListener('DOMContentLoaded', () => setTimeout(() => document.body.classList.add('loaded'), 3000));
renderProducts(); renderCart();
