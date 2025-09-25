fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const swiper_items_sale = document.getElementById("swiper_items_sale");

    const Electronics = document.getElementById("Electronics");

    
    // sale productssssssssssss
    data.forEach((product) => {
      if (product.old_price) {
        const isInCart = cart.some((cartItem) => cartItem.id === product.id);
                // const isInLoveList = loverList.some((loverItem) => loverItem.id === product.id);
        const discount = Math.floor(
          ((product.old_price - product.price) / product.old_price) * 100
        );
        swiper_items_sale.innerHTML += `

             <div class="swiper-slide product">
              <span class="sale_present">${discount}%</span>

              <div class="img_product">
                <a href="#"><img src="${product.img} " alt=""></a>
              </div>

              <div class="start">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i>
              </div>

                        <p class="name_product"><a href="#">${
                          product.name
                        }</a></p>

              <div class="price">
                <p><span>${product.price}</span></p>
                <p class="old_price">${product.old_price}</p>
              </div>

              <div class="icons">
              <span class="btn_add_card ${isInCart ? "active" : ""} " data-id="${
          product.id
        }">
              <i class="fa-solid fa-cart-shopping"></i> ${
                isInCart ? "Item in cart" : "Add to cart"
              }</span>





                
              </div>
            </div>
            
            
            
            
            
            `;
      }
    });

    // electrinicsssssss
    data.forEach((product) => {
      if (product.catetory === "electronics") {
        const isInCart = cart.some((cartItem) => cartItem.id === product.id);
        const oldPriceDel = product.old_price
          ? `<p class="old_price">${product.old_price}</p> `
          : "";
        const saleDel = product.old_price
          ? `<span class="sale_present">${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}%</span>`
          : "";
        Electronics.innerHTML += `


            <div class="swiper-slide product">
            ${saleDel}


              <div class="img_product">
                <a href="#"><img src="${product.img} " alt=""></a>
              </div>

              <div class="start">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i>
              </div>

                        <p class="name_product"><a href="#">${
                          product.name
                        }</a></p>

              <div class="price">
                <p><span>${product.price}</span></p>
               ${oldPriceDel}
              </div>

              <div class="icons">
               <span class="btn_add_card ${
                 isInCart ? "active" : ""
               }" data-id="${product.id}">
              <i class="fa-solid fa-cart-shopping"></i> ${
                isInCart ? "Item in cart" : "Add to cart"
              }</span>



               
              </div>
            </div>
            
            
            
            
            
            `;
      }
    });

    // Fashion & Clothing
    data.forEach((product) => {
      if (product.catetory === "fashion") {
        const isInCart = cart.some((cartItem) => cartItem.id === product.id);

        const appliances = document.getElementById("fashion");
        const oldPriceDel = product.old_price
          ? `<p class="old_price">${product.old_price}</p> `
          : "";

        const saleDel = product.old_price
          ? `<span class="sale_present">${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}%</span>`
          : "";

        appliances.innerHTML += `

            <div class="swiper-slide product">
            ${saleDel}


              <div class="img_product">
                <a href="#"><img src="${product.img} " alt=""></a>
              </div>

              <div class="start">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i>
              </div>

                        <p class="name_product"><a href="#">${
                          product.name
                        }</a></p>

              <div class="price">
                <p><span>${product.price}</span></p>
                ${oldPriceDel}
              </div>

              <div class="icons">
               <span class="btn_add_card ${
                 isInCart ? "active" : ""
               }" data-id="${product.id}">
              <i class="fa-solid fa-cart-shopping"></i> ${
                isInCart ? "Item in cart" : "Add to cart"
              }</span>



              
              </div>
            </div>
            
            
            
            
            
            `;
      }
    });

    // Jewelry & ACCESSORIES
    data.forEach((product) => {
      if (product.catetory === "Jewelry_Watches") {
        const isInCart = cart.some((cartItem) => cartItem.id === product.id);

        const appliances = document.getElementById("Jewelry_Watches");
        const oldPriceDel = product.old_price
          ? `<p class="old_price">${product.old_price}</p> `
          : "";

        const saleDel = product.old_price
          ? `<span class="sale_present">${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}%</span>`
          : "";

        appliances.innerHTML += `

            <div class="swiper-slide product">
            ${saleDel}


              <div class="img_product">
                <a href="#"><img src="${product.img} " alt=""></a>
              </div>

              <div class="start">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i>
              </div>

                        <p class="name_product"><a href="#">${
                          product.name
                        }</a></p>

              <div class="price">
                <p><span>${product.price}</span></p>
                ${oldPriceDel}
              </div>

              <div class="icons">
              <span class="btn_add_card ${isInCart ? "active" : ""}" data-id="${
          product.id
        }">
              <i class="fa-solid fa-cart-shopping"></i> ${
                isInCart ? "Item in cart" : "Add to cart"
              }</span>



               
              </div>
            </div>
            
            
            
            
            
            `;
      }
    });

    // mobilesssssssssssssssssssss
    data.forEach((product) => {
      if (product.catetory === "mobiles") {
        const isInCart = cart.some((cartItem) => cartItem.id === product.id);

        const appliances = document.getElementById("mobiles");
        const oldPriceDel = product.old_price
          ? `<p class="old_price">${product.old_price}</p> `
          : "";

        const saleDel = product.old_price
          ? `<span class="sale_present">${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}%</span>`
          : "";

        mobiles.innerHTML += `

            <div class="swiper-slide product">
            ${saleDel}


              <div class="img_product">
                <a href="#"><img src="${product.img} " alt=""></a>
              </div>

              <div class="start">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i>
              </div>

              <p class="name_product"><a href="#">${product.name}</a></p>

              <div class="price">
                <p><span>${product.price}</span></p>
                ${oldPriceDel}
              </div>

              <div class="icons">
               <span class="btn_add_card ${
                 isInCart ? "active" : ""
               }" data-id="${product.id}">
              <i class="fa-solid fa-cart-shopping"></i> ${
                isInCart ? "Item in cart" : "Add to cart"
              }</span>


                
              </div>
            </div>
            
            
            
            
            
            `;
      }
    });









    // toys & hobbies
    data.forEach((product) => {
      if (product.catetory === "Toys_Hobbies") {
        const isInCart = cart.some((cartItem) => cartItem.id === product.id);

        const appliances = document.getElementById("Toys_Hobbies");
        const oldPriceDel = product.old_price
          ? `<p class="old_price">${product.old_price}</p> `
          : "";

        const saleDel = product.old_price
          ? `<span class="sale_present">${Math.floor(
              ((product.old_price - product.price) / product.old_price) * 100
            )}%</span>`
          : "";

        appliances.innerHTML += `

            <div class="swiper-slide product">
            ${saleDel}


              <div class="img_product">
                <a href="#"><img src="${product.img} " alt=""></a>
              </div>

              <div class="start">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i
                ><i class="fa-solid fa-star"></i>
              </div>

                        <p class="name_product"><a href="#">${product.name}</a></p>

              <div class="price">
                <p><span>${product.price}</span></p>
                ${oldPriceDel}
              </div>

              <div class="icons">
               <span class="btn_add_card" data-id="${product.id}">
              <i class="fa-solid fa-cart-shopping"></i> Add to cart</span>



              
              </div>
            </div>
            
            
            
            
            
            `;
      }
    });
  });

// ``
