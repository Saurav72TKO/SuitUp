// ---------- Cart page ----------

// Get the places on the page we will change
let cartAmount = document.getElementById("cart-amount");
let label = document.getElementById("label");
let shoppingCart = document.getElementById("shopping-cart");

// Load the saved basket from localStorage (or start with an empty one)
let basket = JSON.parse(localStorage.getItem("basket-data")) || [];

// Show the total number of items on the cart icon
let updateCart = () => {
  let cartTotal = basket.reduce((total, x) => total + x.item, 0);
  cartAmount.textContent = cartTotal;
};

// Work out the total bill (price x quantity for every item)
let getTotal = () => {
  return basket.reduce((sum, x) => {
    let product = shopItemData.find((y) => y.id === x.id) || { price: 0 };
    return sum + x.item * product.price;
  }, 0);
};

// Show the cart items, or the "Cart is empty" message
let generateCartItem = () => {
  if (basket.length !== 0) {
    // Total bill with the Checkout and Clear Cart buttons
    label.innerHTML = `
      <h2>Total Bill : $ ${getTotal()}</h2>
      <button class="checkout-btn" onclick="checkout()">Checkout</button>
      <button class="clear-btn" onclick="clearCart()">Clear Cart</button>
    `;

    // One card for every item in the basket
    shoppingCart.innerHTML = basket
      .map((x) => {
        let { id, item } = x;
        let search = shopItemData.find((y) => y.id === id) || {};

        return `
        <div class="cart-item">
          <img src="${search.image}" width="200" alt="${search.name}" />
          <div class="details">
            <div class="title-price-x">
              <p>${search.name}</p>
              <p class="item-price">$ ${search.price}</p>
              <i class="fa-solid fa-trash" onclick="deleteItem(${id})"></i>
            </div>

            <div class="buttons">
              <i class="fa-solid fa-square-minus minus" onclick="decrement(${id})"></i>
              <span class="quantity">${item}</span>
              <i class="fa-solid fa-square-plus plus" onclick="increment(${id})"></i>
            </div>

            <h3>$ ${item * search.price}</h3>
          </div>
        </div>
        `;
      })
      .join("");
  } else {
    // Empty cart
    shoppingCart.innerHTML = ``;
    label.innerHTML = `
      <h2>Cart is empty!</h2>
      <a href="./index.html"><button class="home-btn">Back to home</button></a>
    `;
  }
};

// Add one item
let increment = (id) => {
  let search = basket.find((x) => x.id === id);

  if (search === undefined) {
    basket.push({ id: id, item: 1 });
  } else {
    search.item++;
  }
  update();
};

// Remove one item
let decrement = (id) => {
  let search = basket.find((x) => x.id === id);

  if (search === undefined) return;

  search.item--;
  basket = basket.filter((x) => x.item !== 0); // remove items that reached 0
  update();
};

// Remove one item completely (trash icon)
let deleteItem = (id) => {
  basket = basket.filter((x) => x.id !== id);
  update();
};

// Remove everything from the cart (Clear Cart button)
let clearCart = () => {
  // Ask first, so a wrong click does not delete everything
  if (!confirm("Remove all items from your cart?")) return;

  basket = [];
  update();
};

// Checkout button
// For now it only shows a thank-you message and empties the cart.
// A real payment system can be added later.
let checkout = () => {
  alert(`Thank you for shopping! Your total bill is $ ${getTotal()}.`);

  basket = [];
  update();
};

// Save the basket, then refresh the cart icon and the cart items
let update = () => {
  localStorage.setItem("basket-data", JSON.stringify(basket));
  updateCart();
  generateCartItem();
};

// Run when the page loads
updateCart();
generateCartItem();
