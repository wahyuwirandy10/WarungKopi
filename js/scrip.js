// ================= NAVBAR =================
const navbarNav = document.querySelector('.navbar-nav');

document.querySelector('#humburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

// ================= SEARCH =================
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
  searchForm.classList.toggle('active');
  searchBox.focus();
  e.preventDefault();
};

// ================= SHOPPING CART =================
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
  shoppingCart.classList.toggle('active');
  e.preventDefault();
};

// ================= KLIK DI LUAR =================
const hm = document.querySelector('#humburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }

  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }

  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// ================= MODAL =================
const itemDetailModal = document.querySelector('#item-detail-modal');
const itemDetailButtons = document.querySelectorAll('.item-detail-button');

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    itemDetailModal.style.display = 'flex';
    e.preventDefault();
  };
});

document.querySelector('.modal .close-icon').onclick = (e) => {
  itemDetailModal.style.display = 'none';
  e.preventDefault();
};

window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = 'none';
  }
};



// =======================
// CHECKOUT KE WHATSAPP FINAL
// =======================
window.addEventListener("load", function () {

  const checkoutBtn = document.getElementById('checkout-button');
  if (!checkoutBtn) return;

  checkoutBtn.addEventListener('click', function () {

    const name = document.getElementById('name').value || "-";
    const email = document.getElementById('email').value || "-";
    const phone = document.getElementById('phone').value || "-";

    const cart = Alpine.store('cart');

    if (!cart || !cart.items.length) {
      alert("Keranjang kosong!");
      return;
    }

    let message = `Halo Kopi Wahyu,%0A%0ASaya ingin pesan:%0A`;

    cart.items.forEach(item => {
      message += `- ${item.name} (${item.quantity}x) = Rp${item.total}%0A`;
    });

    message += `%0ATotal: Rp${cart.total}%0A%0A`;
    message += `Nama: ${name}%0AEmail: ${email}%0AHP: ${phone}`;

    const whatsappNumber = "6283890564012";
    const url = `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(url, '_blank');
  });

});
