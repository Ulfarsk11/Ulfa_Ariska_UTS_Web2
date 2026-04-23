fetch('data/products.json')
  .then(res => res.json())
  .then(data => {
    displayProducts(data);
  });

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function displayProducts(products) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden">
        
        <img src="${p.image}" class="w-full h-48 object-cover">

        <div class="p-4">
          <h2 class="font-semibold text-lg">${p.name}</h2>
          <p class="text-gray-500 text-sm">${p.category}</p>

          <p class="text-pink-500 font-bold mt-2">
            ${formatRupiah(p.price)}
          </p>

          <button onclick='addToCart(${JSON.stringify(p)})'
            class="bg-pink-500 text-white w-full mt-3 py-2 rounded-lg hover:bg-pink-600">
            Tambah ke Keranjang
          </button>
        </div>

      </div>
    `;
  });
}

function searchProduct() {
  const keyword = document.getElementById("search").value.toLowerCase();

  fetch('data/products.json')
    .then(res => res.json())
    .then(data => {
      const filtered = data.filter(p =>
        p.name.toLowerCase().includes(keyword)
      );

      displayProducts(filtered);
    });
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Berhasil ditambahkan ke keranjang!");
}