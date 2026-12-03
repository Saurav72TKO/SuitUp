// ---------- Shop page ----------

// Get the places on the page we will change
let shop = document.getElementById("shop");
let cartAmount = document.getElementById("cart-amount");

// Load the saved basket from localStorage (or start with an empty one)
let basket = JSON.parse(localStorage.getItem("basket-data")) || [];

// Build the HTML for every product in data.js
let generateShop = () => {
  return shopItemData
    .map((data) => {
      // Show the saved quantity if this item is already in the basket
      let search = basket.find((x) => x.id === data.id);
      let quantity = search ? search.item : 0;

      return `<div class="item" id="product-${data.id}">
        <div class="image-container">
          <img src="${data.image}" alt="${data.name}" />
        </div>
        <h3 class="item-name">${data.name}</h3>
        <p>${data.description}</p>
        <div class="price-quantity">
          <h2>$ ${data.price}</h2>
          <div class="buttons">
            <i class="fa-solid fa-square-minus minus" onclick="decrement(${data.id})"></i>
            <span class="quantity">${quantity}</span>
            <i class="fa-solid fa-square-plus plus" onclick="increment(${data.id})"></i>
          </div>
        </div>
      </div>`;
    })
    .join("");
};

// Show the total number of items on the cart icon
let updateCart = () => {
  let cartTotal = basket.reduce((total, x) => total + x.item, 0);
  cartAmount.textContent = cartTotal;
};

// Add one item
let increment = (id) => {
  let search = basket.find((x) => x.id === id);

  if (search === undefined) {
    basket.push({ id: id, item: 1 }); // first time: add it to the basket
  } else {
    search.item++; // already there: add one more
  }
  update(id);
};

// Remove one item
let decrement = (id) => {
  let search = basket.find((x) => x.id === id);

  if (search === undefined) return; // nothing to remove

  search.item--;
  basket = basket.filter((x) => x.item !== 0); // remove items that reached 0
  update(id);
};

// Update the quantity on screen, save the basket, update the cart icon
let update = (id) => {
  let search = basket.find((x) => x.id === id);

  document
    .getElementById(`product-${id}`)
    .querySelector(".quantity").textContent = search ? search.item : 0;

  localStorage.setItem("basket-data", JSON.stringify(basket));
  updateCart();
};

// Run when the page loads
shop.innerHTML = generateShop();
updateCart();
