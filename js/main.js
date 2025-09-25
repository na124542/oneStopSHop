// down list in nav
let category_nav_list = document.querySelector(".category_nav_list");
function openCategoryList() {
  category_nav_list.classList.toggle("active");
}


// open and close cart
let cart = document.querySelector(".cart");

function openCloseCart() {
  cart.classList.toggle("active");
}
// take data from josn file
fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const addToCartButton = document.querySelectorAll(".btn_add_card");
    // const loveButton = document.querySelector("icon_product");

    addToCartButton.forEach((button) => {
      button.addEventListener("click", (event) => {
        const productId = parseInt(event.target.getAttribute("data-id"));
        const selectProduct = data.find((product) => product.id === productId);
        addToCart(selectProduct);

        // button of add to card
        const allMatchButton = document.querySelectorAll(
          `.btn_add_card[data-id ="${productId}"]`
        );
        allMatchButton.forEach((btn) => {
          btn.classList.add("active");
          btn.innerHTML = `<i class="fa-solid fa-check"></i></i>Item in cart</span>`;
        });
      });
      
    });



  });

// add product in local storage

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCart();
}

//   add product to container of product ^^

function updateCart() {
  const cartItemsContainer = document.getElementById("cart_items");


  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const checkoutItem = document.getElementById("itemChecout");
  if (checkoutItem) {
    checkoutItem.innerHTML = "";
  }


// add product to item container ^^
  var totalPrace = 0;
  var count = 0;
  cartItemsContainer.innerHTML = "";
  cart.forEach((item, index) => {
    let totalPriceItem = item.price * item.quantity;

    totalPrace += totalPriceItem;

    count += item.quantity;

    cartItemsContainer.innerHTML += `
            <div class="item_cart">
                <img src="${item.img}" alt="image of product">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price_cart">$${totalPriceItem}</p>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-id=${index}>-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="Increase_quantity" data-id=${index}>+</button>
                    </div>
                </div>
                <button class="delete_item" data-index = ${index}><i class="fa-solid fa-trash-can"></i></button>
            </div>`;
// add item in checkout page ^^
    if (checkoutItem) {
      checkoutItem.innerHTML += ` <div class="item_cart">
                            <div class="image_name">
                <img src="${item.img}" alt="image of product">
                                <div class="content">
                    <h4>${item.name}</h4>
                                    <p class="price_cart">$${totalPriceItem}</p>
                                    <div class="quantity_control">
                                        <button class="decrease_quantity"  data-id=${index}>-</button>
                                        <span class="quantity">${item.quantity}</span>
                                        <button class="Increase_quantity"  data-id=${index}>+</button>
                                    </div>
                                </div>
                            </div>
                            <button class="delete_item"  data-index = ${index}><i class="fa-solid fa-trash-can"></i></button>
                        </div>`;
    }
  });

  const priceCartTotal = document.querySelector(".price_cart_toral");
  console.log(priceCartTotal);
  const countItemHeader = document.querySelector(".count-item-header");
  const counItemCart = document.querySelector(".Count_item_cart");

  priceCartTotal.innerHTML = `$ ${totalPrace}`;
  counItemCart.innerHTML = count;
  countItemHeader.innerHTML = count;
  if (checkoutItem) {
    const subTotal = document.querySelector(".subtotal_checkout");
    const total = document.querySelector(".total_checkout");
    subTotal.innerHTML = `$ ${totalPrace}`;
    total.innerHTML = `$ ${totalPrace + 20}`;
  }

  const icreaseindex = document.querySelectorAll(".Increase_quantity");
  const decreaseindex = document.querySelectorAll(".decrease_quantity");

  icreaseindex.forEach((button) => {
    button.addEventListener("click", (event) => {
      const itemindex = event.target.getAttribute("data-id");
      increaseQuantaty(itemindex);
    });
  });

  decreaseindex.forEach((button) => {
    button.addEventListener("click", (event) => {
      const itemIndex = event.target.getAttribute("data-id");
      decreaseQuantaty(itemIndex);
    });
  });

  // to delete item from container of products ^^
  const deletBtn = document.querySelectorAll(".delete_item");
  deletBtn.forEach((button) => {
    button.addEventListener("click", (event) => {
      const itemIndex = event.target
        .closest("button")
        .getAttribute("data-index");
      removeFromCart(itemIndex);
    });
  });
}

// increase button
function increaseQuantaty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

// decrease button
function decreaseQuantaty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function removeFromCart(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const removeProduct = cart.splice(index, 1)[0];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
  updateButtonState(removeProduct.id);
}

// change button from item in card to add to card
function updateButtonState(productId) {
  const allMatchButton = document.querySelectorAll(
    `.btn_add_card[data-id ="${productId}"]`
  );
  allMatchButton.forEach((button) => {
    button.classList.remove("active");
    button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add to cart</span>`;
  });
}

// calling function to not remove product from container when make refreash
updateCart();

let navList = document.querySelector(".nav-links");
let headerCloseIcon = document.getElementById("header_close_icon");

function closeheader() {
  navList.classList.toggle("active");
}



// dark mode
const toggleIcon = document.getElementById("theme-icon");
function toggleDarkMode(){
  document.body.classList.toggle("darkmode");
  toggleIcon.innerHTML = document.body.classList.contains("darkmode")?`<i class="fa-solid fa-moon"></i>`:`<i class="fa-solid fa-sun"></i>`;

}
































