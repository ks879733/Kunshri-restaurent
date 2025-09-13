// Cart functionality
let cartCount = 0;
const cartCounter = document.getElementById('cartCount');

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartCounter.textContent = cartCount;
    btn.textContent = "Added!";
    btn.disabled = true;
    btn.style.background = "#4caf50";
  });
});

// Search filter
const searchInput = document.querySelector('.search-bar input');
const menuItems = document.querySelectorAll('.menu-items .item');

searchInput.addEventListener('input', () => {
  const term = searchInput.value.toLowerCase();
  menuItems.forEach(item => {
    const name = item.dataset.name.toLowerCase();
    if (name.includes(term)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});