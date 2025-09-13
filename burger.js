const burgers = [
  { id: 1, name: "Classic Burger", price: 150, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww", rating: 4.3, offer: 10 },
  { id: 2, name: "Cheese Burger", price: 180, img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D", rating: 4.7, offer: 15 },
  { id: 3, name: "Double Patty Burger", price: 220, img: "https://images.unsplash.com/photo-1586816001966-79b736744398?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJ1cmd1ZXJ8ZW58MHx8MHx8fDA%3D", rating: 4.5, offer: 20 }
];

const burgerContainer = document.getElementById("burger-container");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

let cart = [];

function renderBurgers() {
  burgerContainer.innerHTML = burgers.map(burger => {
    const discount = Math.round(burger.price - (burger.price * burger.offer / 100));
    return `
      <div class="item">
        <img src="${burger.img}" alt="${burger.name}">
        <h3>${burger.name}</h3>
        <p>⭐ ${burger.rating} / 5</p>
        <p class="offer">${burger.offer}% OFF</p>
        <p class="price-tag"><del>₹${burger.price}</del> <strong>₹${discount}</strong></p>
        <button class="btn" onclick="addToCart(${burger.id})">Add to Cart</button>
        <button class="btn buy">Buy Now</button>
      </div>
    `;
  }).join("");
}

function addToCart(id) {
  const burger = burgers.find(b => b.id === id);
  cart.push(burger);
  updateCart();
}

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


renderBurgers();
