// Handle "Buy Now" button
function buyNow(product, price) {
  const orderData = {
    product: product,
    quantity: 1,
    customerName: "Test User",
    phone: "9876543210",
    address: "Test Address, Gujarat"
  };

  fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(orderData)
  })
    .then(res => res.json())
    .then(data => {
      alert("Order placed successfully!");
      console.log(data);
    })
    .catch(error => {
      alert("Failed to place order.");
      console.error("Order error:", error);
    });
}

// Handle "Add to Cart" button
function addToCart(product, price) {
  alert(`Added ${product} to cart (₹${price})`);
}

// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const searchIcon = document.getElementById("search-icon");
  const searchContainer = document.querySelector(".search-container");
  const searchInput = document.getElementById("search-input");
  const searchSubmit = document.getElementById("search-submit");

  // Toggle visibility of search bar
  searchIcon.addEventListener("click", () => {
    searchContainer.style.display =
      searchContainer.style.display === "block" ? "none" : "block";
  });

  // Search functionality
  searchSubmit.addEventListener("click", () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      alert("Please enter a search term.");
      return;
    }

    const sections = document.querySelectorAll("section");
    let found = false;

    sections.forEach((section) => {
      const title = section.querySelector("h2");
      if (
        title &&
        (title.innerText.toLowerCase().includes(query) ||
         section.id.toLowerCase().includes(query.replace(/\s+/g, "-")))
      ) {
        section.scrollIntoView({ behavior: "smooth" });
        found = true;
      }
    });

    if (!found) {
      alert("No matching product found.");
    }

    searchInput.value = "";
    searchContainer.style.display = "none";
  });
});
let cart = [];

function addToCart(product, price) {
  const existing = cart.find(item => item.product === product);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, price, quantity: 1 });
  }
  alert(`Added ${product} to cart (₹${price})`);
  updateCartUI();
}

function updateCartUI() {
  const cartList = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.textContent = `${item.product} x${item.quantity} – ₹${item.price * item.quantity}`;
    cartList.appendChild(li);
  });

  cartTotal.textContent = `Total: ₹${total}`;
}

function clearCart() {
  cart = [];
  updateCartUI();
  alert("Cart cleared.");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  alert("Proceeding to checkout...");
  // Future: redirect or send data to backend
}

// Show/hide cart
document.querySelector(".fa-shopping-cart").addEventListener("click", () => {
  const cartBox = document.getElementById("cart-container");
  cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
});
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name && email && message) {
      alert("Thank you for contacting us! We’ll get back to you soon.");
      contactForm.reset();
    } else {
      alert("Please fill in all fields.");
    }
  });
});








