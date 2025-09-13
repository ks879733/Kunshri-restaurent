const pizzas = [
  { id: 1, name: "Margherita", price: 199, img: "img/cheese.jpg", rating: 4.2, offer: 10 },
  { id: 2, name: "Farmhouse", price: 299, img: "img/corn.jpg", rating: 4.5, offer: 15 },
  { id: 3, name: "Pepperoni", price: 349, img: "img/italian.jpg", rating: 4.7, offer: 20 },
  { id: 4, name: "Cheese Burst", price: 250, img: "img/doublecheese.jpg", rating: 4.1, offer: 12 },
  {id: 5, name: "Cheese Burst", price: 198, img: "img/makhani.jpg", rating: 3.8, offer: 12},
  {id: 6, name: "Cheese Burst", price: 149, img: "img/peri.jpg", rating: 3.9, offer: 12},
];

const pizzaContainer = document.getElementById("pizza-container");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartPanel = document.getElementById("cartPanel");
const cartIcon = document.querySelector(".cart");

let cart = [];

// Render pizzas
function renderPizzas() {
  pizzaContainer.innerHTML = pizzas.map(pizza => {
    const discountPrice = Math.round(pizza.price - (pizza.price * pizza.offer / 100));
    return `
      <div class="item">
        <img src="${pizza.img}" alt="${pizza.name}">
        <h3>${pizza.name}</h3>
        <p>⭐ ${pizza.rating} / 5</p>
        <p class="offer">${pizza.offer}% OFF</p>
        <p class="price-tag"><del>₹${pizza.price}</del> <strong>₹${discountPrice}</strong></p>
        <button class="btn" onclick="addToCart(${pizza.id})">Add to Cart</button>
        <button class="btn buy">Buy Now</button>
      </div>
    `;
  }).join("");
}

// Add to cart
function addToCart(id) {
  const pizza = pizzas.find(p => p.id === id);
  cart.push(pizza);
  updateCart();
  openCart();
}

// Update cart
function updateCart() {
  cartCount.textContent = cart.length;
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div>
        <p><strong>${item.name}</strong></p>
        <p>₹${item.price}</p>
      </div>
      <button onclick="removeFromCart(${index})">❌</button>
    </div>
  `).join("");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `Total: ₹${total}`;
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Open cart panel
function openCart() {
  cartPanel.classList.add("active");
}

// Close cart panel
function closeCart() {
  cartPanel.classList.remove("active");
}

// Toggle mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  if (navLinks.style.display === "flex") {
    navLinks.style.display = "none";
  } else {
    navLinks.style.display = "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.background = "#ff6347";
    navLinks.style.position = "absolute";
    navLinks.style.top = "60px";
    navLinks.style.right = "0";
    navLinks.style.width = "200px";
    navLinks.style.padding = "10px";
    navLinks.style.borderRadius = "5px";
  }
});

// Show cart when clicking cart icon
cartIcon.addEventListener("click", openCart);

// Initial render
renderPizzas();
