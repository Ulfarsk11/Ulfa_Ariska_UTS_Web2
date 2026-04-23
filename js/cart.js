let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-list");
let total = 0;

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function renderCart() {
  container.innerHTML = "";
  total = 0;

  cart.forEach((item, index) => {
    const qty = item.qty || 1;
    total += item.price * qty;

    container.innerHTML += `
      <div class="bg-white p-4 rounded shadow flex justify-between items-center">
        
        <div>
          <h2 class="font-bold">${item.name}</h2>
          <p>${formatRupiah(item.price)}</p>

          <div class="mt-2 flex items-center gap-2">
            <button onclick="updateQty(${index}, -1)" class="px-2 bg-gray-300">-</button>
            <span>${qty}</span>
            <button onclick="updateQty(${index}, 1)" class="px-2 bg-gray-300">+</button>
          </div>
        </div>

        <button onclick="removeItem(${index})" 
          class="text-red-500 font-semibold">
          Hapus
        </button>

      </div>
    `;
  });

  document.getElementById("total").innerText =
    "Total: " + formatRupiah(total);
}

function updateQty(index, change) {
  cart[index].qty = (cart[index].qty || 1) + change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }
  window.location.href = "checkout.html";
}

renderCart();