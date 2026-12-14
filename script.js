const products = `Anggur Merah|kg|100000|Buah
Apel Fuji|kg|45000|Buah
Apel Manalagi|kg|40000|Buah
Asparagus Baby|kg|90000|Sayuran
Asparagus Super|kg|120000|Sayuran
Avocado|kg|50000|Buah
Ayam Fillet|kg|65000|Protein
Ayam Utuh|kg|48000|Protein
Baby Bean|kg|80000|Sayuran
Baby Kyuri|kg|70000|Sayuran
Baby Potato|kg|15000|Sayuran
Banana Leaves|pcs|6000|Sayuran
Basil|kg|100000|Bumbu
Bayam|kg|15000|Sayuran
Beetroot|kg|50000|Sayuran
Broccoli|kg|70000|Sayuran
Carrot Import|kg|30000|Sayuran
Celery Stick|pcs|70000|Sayuran
Chicken Egg|pcs|2000|Protein
Coriander|kg|90000|Bumbu
Cauliflower|kg|60000|Sayuran
Cucumber|ikat|17000|Sayuran
Dill|kg|280000|Bumbu
Dragon Fruit|kg|25000|Buah
Edamame|kg|30000|Sayuran
Eggplant|kg|12000|Sayuran
Fox Coy|kg|25000|Sayuran
Frizee|kg|100000|Sayuran
Garlic Clean|kg|45000|Bumbu
Ginger|pcs|27000|Bumbu
Green Capsicum|kg|67000|Sayuran
Green Chilli|kg|65000|Bumbu
Gula Pasir|kg|22000|Protein
Hot Chili|kg|100000|Bumbu
Iceberg|kg|60000|Sayuran
Jeruk Lumajang Super|kg|24000|Buah
Kacang Tanah|kg|45000|Protein
Kale|kg|70000|Sayuran
Kangkung|kg|15000|Sayuran
Kemangi|ikat|4000|Bumbu
Kemiri|kg|60000|Bumbu
Kencur|kg|50000|Bumbu
Kentang Super|kg|23000|Sayuran
Ketumbar Whole|kg|65000|Bumbu
Kol|kg|18000|Sayuran
Kol Merah|kg|50000|Sayuran
Kunyit|kg|15000|Bumbu
Kurma|kg|50000|Buah
Laos|kg|15000|Bumbu
Leek|kg|60000|Sayuran
Lemo|kg|60000|Buah
Lemon Grass|kg|30000|Bumbu
Lemon Import|kg|60000|Buah
Lime|kg|30000|Buah
Lobak|kg|30000|Sayuran
Loloroso|kg|60000|Sayuran
Long Bean|kg|25000|Sayuran
Mangga|kg|30000|Buah
Manggis|kg|65000|Buah
Mint Leave|kg|110000|Bumbu
Mix Capsicum|kg|65000|Sayuran
Mushroom Button|kg|52000|Sayuran
Mushroom Oyster|kg|45000|Sayuran
Mushroom Portabello|kg|150000|Sayuran
Mushroom Shitake|kg|180000|Sayuran
Onion|kg|23000|Bumbu
Orange Bali|kg|18000|Buah
Oregano|kg|180000|Bumbu
Paha Ayam Utuh|kg|48000|Protein
Parsley|kg|60000|Bumbu
Peeled Coconut|sisir|20000|Protein
Pear|kg|30000|Buah
Pepaya|kg|14000|Buah
Pineapple Sunpride|kg|33000|Buah
Pisang Ambon|kg|27000|Buah
Pisang Mas|sisir|14000|Buah
Pumpkin|kg|15000|Sayuran
Radicchio|kg|75000|Sayuran
Red Capsicum|kg|65000|Sayuran
Red Chilli|kg|60000|Bumbu
Red Onion|kg|80000|Bumbu
Rock Melon|kg|25000|Buah
Romana Baby|kg|60000|Sayuran
Rosemary|kg|170000|Bumbu
Rucola Rocket|kg|70000|Sayuran
Rucola Wild|kg|104000|Sayuran
Sage|kg|180000|Bumbu
Selada Kriting|kg|75000|Sayuran
Seledri Local|kg|50000|Sayuran
Shallot Clean|kg|50000|Bumbu
Spinach|kg|100000|Sayuran
Spring Onion|kg|85000|Sayuran
Strawberry|kg|90000|Buah
Sunkist|kg|45000|Buah
Sweet Corn|pack|12000|Sayuran
Tempe|pcs|3000|Protein
Tomato|kg|18000|Sayuran
Tomato Cherry|kg|40000|Sayuran
Thyme|kg|250000|Bumbu
Watermelon|kg|15000|Buah
Yellow Capsicum|kg|65000|Sayuran
Zucchini|kg|75000|Sayuran`
  .split("\n")
  .map((row, index) => {
    const [name, unit, price, category] = row.split("|");
    return { id: index + 1, name, unit, price: Number(price), category };
  });

const categoryImages = {
  Buah: "photo-1610832958506-aa56368176cf",
  Sayuran: "photo-1540420773420-3366772f4999",
  Bumbu: "photo-1596040033229-a9821ebd058d",
  Protein: "photo-1604503468506-a8da13d82791",
};
const rupiah = (number) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0,
}).format(number);
const formatQuantity = (quantity) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 }).format(quantity);
const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const categoryList = document.querySelector("#category-list");
const sortSelect = document.querySelector("#sort-select");
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");
const cartDrawer = document.querySelector("#cart-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
const toast = document.querySelector("#toast");
let selectedCategory = "Semua";
let searchTerm = "";
let toastTimer;

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.warn(`Tidak dapat membaca ${key} dari penyimpanan lokal.`, error);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Tidak dapat menyimpan ${key} ke penyimpanan lokal.`, error);
  }
}

let cart = readStorage("rama-fresh-cart", []);

function productImage(product, width = 600) {
  return `https://images.unsplash.com/${categoryImages[product.category]}?auto=format&fit=crop&w=${width}&q=80`;
}

function filteredProducts() {
  let visible = products.filter((product) => {
    const matchesCategory = selectedCategory === "Semua" || product.category === selectedCategory;
    const matchesSearch = `${product.name} ${product.category} ${product.unit}`
      .toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  if (sortSelect.value === "price-low") visible = visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible = visible.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "name") visible = visible.sort((a, b) => a.name.localeCompare(b.name, "id"));
  return visible;
}

function renderProducts() {
  const visible = filteredProducts();
  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${productImage(product)}" alt="${product.name}" loading="lazy" />
        <span class="product-tag">${product.category}</span>
        <button class="quick-add" data-add="${product.id}">+ Tambah pesanan</button>
      </div>
      <div class="product-meta"><span>${product.category}</span><span>Harga per ${product.unit}</span></div>
      <h3 class="product-name">${product.name}</h3>
      <div class="product-bottom"><span class="product-price">${rupiah(product.price)} <span class="unit-label">/ ${product.unit}</span></span></div>
    </article>
  `).join("");
  grid.hidden = visible.length === 0;
  emptyState.hidden = visible.length !== 0;
  resultsCount.textContent = `Menampilkan ${visible.length} dari ${products.length} produk`;
}

function updateCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector("#cart-count").textContent = formatQuantity(itemCount);
  document.querySelector("#drawer-item-count").textContent = `(${formatQuantity(itemCount)})`;
  document.querySelector("#cart-subtotal").textContent = rupiah(cart.reduce((total, item) => total + item.price * item.quantity, 0));
  document.querySelector("#cart-empty").hidden = cart.length > 0;
  document.querySelector("#drawer-footer").hidden = cart.length === 0;
  document.querySelector("#cart-items").innerHTML = cart.map((item) => {
    const step = item.unit.toLowerCase() === "kg" ? 0.5 : 1;
    return `
      <div class="cart-line">
        <img src="${productImage(item, 180)}" alt="${item.name}" />
        <div class="cart-line-details"><strong>${item.name}</strong><span>${rupiah(item.price)} / ${item.unit}</span>
          <div class="quantity-control"><button data-quantity="${item.id}" data-change="${-step}" aria-label="Kurangi jumlah ${item.name}">−</button><span>${formatQuantity(item.quantity)} ${item.unit}</span><button data-quantity="${item.id}" data-change="${step}" aria-label="Tambah jumlah ${item.name}">+</button></div>
        </div>
        <div class="cart-line-end"><strong>${rupiah(item.price * item.quantity)}</strong><button class="remove-item" data-remove="${item.id}">Hapus</button></div>
      </div>`;
  }).join("");
  saveStorage("rama-fresh-cart", cart);
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  updateCart();
  showToast(`${product.name} ditambahkan ke pesanan`);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function setCartOpen(open) {
  cartDrawer.classList.toggle("is-open", open);
  backdrop.classList.toggle("is-open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.querySelector("#close-cart").focus();
}

grid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(Number(addButton.dataset.add));
});

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  categoryList.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
  renderProducts();
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim();
  renderProducts();
});
sortSelect.addEventListener("change", renderProducts);
document.querySelector("#clear-filters").addEventListener("click", () => {
  selectedCategory = "Semua";
  searchTerm = "";
  searchInput.value = "";
  categoryList.querySelectorAll(".category-chip").forEach((chip, index) => chip.classList.toggle("active", index === 0));
  renderProducts();
});

document.querySelector("#open-cart").addEventListener("click", () => setCartOpen(true));
document.querySelector("#close-cart").addEventListener("click", () => setCartOpen(false));
document.querySelector("#continue-shopping").addEventListener("click", () => setCartOpen(false));
backdrop.addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setCartOpen(false);
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
    document.querySelector("#koleksi").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelector("#cart-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const item = cart.find((entry) => entry.id === Number(quantityButton.dataset.quantity));
    if (!item) return;
    item.quantity = Math.round((item.quantity + Number(quantityButton.dataset.change)) * 100) / 100;
    cart = cart.filter((entry) => entry.quantity > 0);
    updateCart();
  }
  if (removeButton) {
    cart = cart.filter((entry) => entry.id !== Number(removeButton.dataset.remove));
    updateCart();
  }
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  if (cart.length === 0) return;
  const lines = cart.map((item) => `• ${item.name}: ${formatQuantity(item.quantity)} ${item.unit} — ${rupiah(item.price * item.quantity)}`);
  const total = rupiah(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
  const message = encodeURIComponent(`Halo ud.ramafrsh, saya ingin memesan:\n${lines.join("\n")}\n\nPerkiraan total: ${total}\n\nMohon konfirmasi stok dan pengiriman.\nNama:\nAlamat:`);
  window.open(`https://wa.me/6281934375145?text=${message}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#email-input").value.trim();
  if (!message) return;
  const whatsappMessage = encodeURIComponent(`Halo ud.ramafrsh, saya ingin bertanya: ${message}`);
  window.open(`https://wa.me/6281934375145?text=${whatsappMessage}`, "_blank", "noopener,noreferrer");
  document.querySelector("#newsletter-message").textContent = "Pesan WhatsApp siap dikirim.";
  document.querySelector("#email-input").value = "";
});

document.querySelector("#mobile-search").addEventListener("click", () => {
  const header = document.querySelector(".site-header");
  const isOpen = header.classList.toggle("search-open");
  if (isOpen) searchInput.focus();
});

updateCart();
renderProducts();
