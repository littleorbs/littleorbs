
 // =====================================
 // LITTLEORBS WEBSITE
 // =====================================

 // CART
 let cart = JSON.parse(localStorage.getItem("littleOrbsCart")) || [];

 // =====================================
 // PRODUCTS
 // =====================================

 let products = [];

 const defaultImages = {
     "Moss Garden": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
     "Mini Green": "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
     "Forest Orb": "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500"
 };

 // SAVE PRODUCTS
 function saveProducts() {
     localStorage.setItem("littleOrbsProducts", JSON.stringify(products));
 }

 // GET STOCK
 function getStock(name) {
     const product = products.find(p => p.name === name);
     return product ? Number(product.stock) || 0 : 0;
 }

 // =====================================
 // LOAD PRODUCTS FROM FIREBASE
 // =====================================

 function loadProductsFromFirebase() {

     db.collection("products").onSnapshot(

         function(snapshot) {

             products = [];

             snapshot.forEach(function(doc) {

                 const product = doc.data();

                 products.push({
                     id: doc.id,
                     name: product.name,
                     price: Number(product.price) || 0,
                     stock: Number(product.stock) || 0,
                     image: product.image || defaultImages[product.name] || "",
                     category: product.category || "garden",
                     description: product.description || ""
                 });

             });

             saveProducts();

             displayProducts();

             updateCart();

             console.log("Products loaded from Firebase!");

         },

         function(error) {

             console.error("Firebase Product Error:", error);

             alert("Products could not load. Please check Firebase settings.");

         }

     );

 }

 // =====================================
 // DISPLAY PRODUCTS
 // =====================================

 function displayProducts() {

     const container = document.getElementById("products-container");

     if (!container) return;

     container.innerHTML = "";

     products.forEach((product, index) => {

         const card = document.createElement("div");

         card.className = "product-card";

         card.dataset.category = product.category || "garden";

         const image = product.image || "";

         card.innerHTML = `
             <img src="${image}" alt="">
             <h3></h3>
             <p>Rs. ${Number(product.price).toLocaleString()}</p>
             <p class="stock-status"></p>
             <button type="button">Add to Cart</button>
         `;

         card.querySelector("h3").textContent = product.name;

         card.querySelector(".stock-status").textContent =
             Number(product.stock) > 0
                 ? "In Stock: " + product.stock
                 : "Out of Stock";

         const button = card.querySelector("button");

         if (Number(product.stock) <= 0) {

             button.disabled = true;

             button.textContent = "Out of Stock";

         }

         button.addEventListener("click", event => {

             event.stopPropagation();

             addToCart(product.name, product.price, image);

         });

         card.addEventListener("click", () => {

             showProduct(
                 product.name,
                 product.price,
                 image,
                 product.description || ""
             );

         });

         container.appendChild(card);

     });

     filterProducts();

 }

 // =====================================
 // ADD TO CART
 // =====================================

 function addToCart(name, price, image) {

     const stock = getStock(name);

     let item = cart.find(p => p.name === name);

     if (stock <= 0) {

         alert(name + " is Out of Stock!");

         return false;

     }

     if (item && item.quantity >= stock) {

         alert("Only " + stock + " items available!");

         return false;

     }

     if (item) {

         item.quantity++;

     } else {

         cart.push({
             name,
             price,
             image,
             quantity: 1
         });

     }

     updateCart();

     return true;

 }

 // =====================================
 // UPDATE CART
 // =====================================

 function updateCart() {

     localStorage.setItem("littleOrbsCart", JSON.stringify(cart));

     const cartItems = document.getElementById("cart-items");

     const totalElement = document.getElementById("cart-total");

     if (!cartItems || !totalElement) return;

     let total = 0;

     cartItems.innerHTML = "";

     if (cart.length === 0) {

         cartItems.innerHTML = "<p>Your cart is empty.</p>";

     }

     cart.forEach((item, index) => {

         total += item.price * item.quantity;

         cartItems.innerHTML += `
             <div class="cart-item">

                 <img src="${item.image}" alt="">

                 <div class="cart-info">

                     <h3>${item.name}</h3>

                     <p>Rs. ${item.price.toLocaleString()}</p>

                     <div class="quantity-controls">

                         <button onclick="changeQuantity(${index}, -1)">−</button>

                         <span>${item.quantity}</span>

                         <button onclick="changeQuantity(${index}, 1)">+</button>

                     </div>

                 </div>

                 <div class="cart-actions">

                     <strong>
                         Rs. ${(item.price * item.quantity).toLocaleString()}
                     </strong>

                     <button class="remove-button" onclick="removeItem(${index})">
                         Remove
                     </button>

                 </div>

             </div>
         `;

     });

     totalElement.innerText = "Rs. " + total.toLocaleString();

 }

 // =====================================
 // CHANGE QUANTITY
 // =====================================

 function changeQuantity(index, amount) {

     const item = cart[index];

     if (!item) return;

     const stock = getStock(item.name);

     if (amount > 0 && item.quantity >= stock) {

         alert("Only " + stock + " items available!");

         return;

     }

     item.quantity += amount;

     if (item.quantity <= 0) {

         cart.splice(index, 1);

     }

     updateCart();

 }

 // =====================================
 // REMOVE ITEM
 // =====================================

 function removeItem(index) {

     cart.splice(index, 1);

     updateCart();

 }

 // =====================================
 // CLEAR CART
 // =====================================

 function clearCart() {

     cart = [];

     localStorage.removeItem("littleOrbsCart");

     updateCart();

 }

 // =====================================
 // SHOW PRODUCT DETAILS
 // =====================================

 function showProduct(name, price, image, description) {

     document.getElementById("main-content").style.display = "none";

     document.getElementById("product-details").style.display = "block";

     document.getElementById("detail-name").innerText = name;

     document.getElementById("detail-price").innerText =
         "Rs. " + Number(price).toLocaleString();

     document.getElementById("detail-image").src = image;

     document.getElementById("detail-description").innerText = description;

     const stock = getStock(name);

     const detailButton = document.getElementById("detail-add-button");

     detailButton.disabled = stock <= 0;

     detailButton.innerText =
         stock > 0 ? "Add to Cart 🛒" : "Out of Stock";

     detailButton.onclick = function() {

         addToCart(name, price, image);

     };

     window.scrollTo({ top: 0, behavior: "smooth" });

 }

 // =====================================
 // CLOSE PRODUCT
 // =====================================

 function closeProduct() {

     document.getElementById("product-details").style.display = "none";

     document.getElementById("main-content").style.display = "block";

     document.getElementById("shop").scrollIntoView({
         behavior: "smooth"
     });

 }

 // =====================================
 // CUSTOMER ORDER SYSTEM
 // =====================================

 const orderForm = document.getElementById("order-form");

 if (orderForm) {

     orderForm.addEventListener("submit", function(event) {

         event.preventDefault();

         const customerName =
             document.getElementById("customer-name").value.trim();

         const customerPhone =
             document.getElementById("customer-phone").value.trim();

         const customerAddress =
             document.getElementById("customer-address").value.trim();

         const paymentSlipInput =
             document.getElementById("payment-slip");

         const paymentSlip =
             paymentSlipInput ? paymentSlipInput.files[0] : null;

         if (!customerName || !customerPhone || !customerAddress) {

             alert("Please enter all customer details!");

             return;

         }

         if (cart.length === 0) {

             alert("Your cart is empty!");

             return;

         }

         if (!paymentSlip) {

             alert("Please upload your payment receipt!");

             return;

         }

         if (!paymentSlip.type.startsWith("image/")) {

             alert("Please select a valid receipt image!");

             return;

         }

         // CREATE ORDER

         const order = {

             id: Date.now(),

             customerName,

             customerPhone,

             customerAddress,

             items: cart.map(item => ({

                 name: item.name,

                 price: item.price,

                 quantity: item.quantity

             })),

             total: cart.reduce(
                 (sum, item) => sum + item.price * item.quantity,
                 0
             ),

             status: "Pending",

             date: new Date().toLocaleString()

         };

         // SAVE ORDER LOCALLY

         let orders = JSON.parse(
             localStorage.getItem("littleOrbsOrders")
         ) || [];

         orders.push(order);

         localStorage.setItem(
             "littleOrbsOrders",
             JSON.stringify(orders)
         );

         // WHATSAPP MESSAGE

         let message = "🌿 LITTLEORBS - NEW ORDER\n\n";

         message += "Order ID: " + order.id + "\n";

         message += "Customer: " + customerName + "\n";

         message += "Phone: " + customerPhone + "\n";

         message += "Address: " + customerAddress + "\n\n";

         message += "ORDER DETAILS:\n";

         order.items.forEach(item => {

             message += item.name + " x " + item.quantity;

             message += " = Rs. " + (item.price * item.quantity) + "\n";

         });

         message += "\nTOTAL: Rs. " + order.total;

         message += "\n\nPayment receipt will be attached separately.";

         // OPEN WHATSAPP

         const whatsappNumber = "94783711090";

         const whatsappURL =
             "https://wa.me/" + whatsappNumber +
             "?text=" + encodeURIComponent(message);

         window.open(whatsappURL, "_blank");

         alert(
             "Order saved in this browser!\n\n" +
             "Please attach your payment receipt image in WhatsApp before sending."
         );

     });

 }

 // =====================================
 // SEARCH PRODUCTS
 // =====================================

 function filterProducts() {

     const searchInput = document.getElementById("product-search");

     const container = document.getElementById("products-container");

     if (!searchInput || !container) return;

     const search = searchInput.value.toLowerCase();

     const cards = container.querySelectorAll(".product-card");

     let found = 0;

     cards.forEach(card => {

         const name = card.querySelector("h3").innerText.toLowerCase();

         const matches = name.includes(search);

         card.style.display = matches ? "block" : "none";

         if (matches) found++;

     });

     const noProducts = document.getElementById("no-products");

     if (noProducts) {

         noProducts.style.display = found === 0 ? "block" : "none";

     }

 }

 // =====================================
 // CATEGORY FILTER
 // =====================================

 function filterCategory(category) {

     const cards = document.querySelectorAll(".product-card");

     const searchInput = document.getElementById("product-search");

     if (searchInput) searchInput.value = "";

     let found = 0;

     cards.forEach(card => {

         const productCategory = card.dataset.category;

         const matches =
             category === "all" || productCategory === category;

         card.style.display = matches ? "block" : "none";

         if (matches) found++;

     });

     const noProducts = document.getElementById("no-products");

     if (noProducts) {

         noProducts.style.display = found === 0 ? "block" : "none";

     }

 }

 // =====================================
 // PAYMENT RECEIPT PREVIEW
 // =====================================

 const paymentSlipInput = document.getElementById("payment-slip");

 const slipPreview = document.getElementById("slip-preview");

 if (paymentSlipInput && slipPreview) {

     paymentSlipInput.addEventListener("change", function() {

         const file = this.files[0];

         if (!file) {

             slipPreview.src = "";

             slipPreview.style.display = "none";

             return;

         }

         if (!file.type.startsWith("image/")) {

             alert("Please choose an image file.");

             this.value = "";

             slipPreview.src = "";

             slipPreview.style.display = "none";

             return;

         }

         const reader = new FileReader();

         reader.onload = function(event) {

             slipPreview.src = event.target.result;

             slipPreview.style.display = "block";

         };

         reader.readAsDataURL(file);

     });

 }

 // =====================================
 // WEBSITE START
 // =====================================

 updateCart();

 loadProductsFromFirebase();
