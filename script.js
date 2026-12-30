
// =====================================
// LITTLEORBS WEBSITE
// FIREBASE PRODUCTS + CUSTOMER ORDERS
// CUSTOMER AUTHENTICATION
// FLOATING CART BUTTON
// GLOBAL LIGHT / DARK THEME
// =====================================


// =====================================
// GLOBAL THEME SYSTEM
// =====================================

function applyWebsiteTheme(theme) {

    if (theme !== "light" && theme !== "dark") {
        theme = "light";
    }

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("littleOrbs-theme", theme);

    document.querySelectorAll("[data-theme-choice]").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.themeChoice === theme
        );

    });

}


// =====================================
// CHANGE THEME
// =====================================

function changeTheme(theme) {

    applyWebsiteTheme(theme);

}


// =====================================
// LOAD SAVED THEME
// =====================================

(function() {

    const savedTheme =
        localStorage.getItem("littleOrbs-theme") || "light";

    applyWebsiteTheme(savedTheme);

})();


// =====================================
// CART
// =====================================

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


// =====================================
// SAVE PRODUCTS
// =====================================

function saveProducts() {

    localStorage.setItem("littleOrbsProducts", JSON.stringify(products));

}


// =====================================
// GET STOCK
// =====================================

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
// CUSTOMER AUTH HEADER
// =====================================

function updateCustomerHeader(user) {

    const loginLink = document.getElementById("account-login-link");

    const registerLink = document.getElementById("account-register-link");

    const accountLink = document.getElementById("my-account-link");

    if (user) {

        if (loginLink) loginLink.style.display = "none";

        if (registerLink) registerLink.style.display = "none";

        if (accountLink) accountLink.style.display = "inline-block";

    } else {

        if (loginLink) loginLink.style.display = "inline-block";

        if (registerLink) registerLink.style.display = "inline-block";

        if (accountLink) accountLink.style.display = "none";

    }

}


// =====================================
// SHOW ADD TO CART SUCCESS
// =====================================

function showAddedButton(button) {

    if (!button) return;

    const card = button.closest(".product-card");

    button.textContent = "Added to Cart ✓";

    if (card) {

        let message = card.querySelector(".cart-success-message");

        if (!message) {

            message = document.createElement("div");

            message.className = "cart-success-message";

            const successText = document.createElement("p");

            successText.textContent = "✓ Product added successfully!";

            message.appendChild(successText);

            card.appendChild(message);

        }

        message.style.display = "block";

        clearTimeout(message.hideTimer);

        message.hideTimer = setTimeout(function() {

            message.style.display = "none";

        }, 2000);

    }

    clearTimeout(button.resetTimer);

    button.resetTimer = setTimeout(function() {

        button.textContent = "Add to Cart";

    }, 2000);

}


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    const container = document.getElementById("products-container");

    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.dataset.category = product.category || "garden";

        card.innerHTML = `
            <img src="${product.image}" alt="">

            <h3></h3>

            <p>Rs. ${Number(product.price).toLocaleString()}</p>

            <p class="stock-status"></p>

            <button type="button" class="add-cart-button">
                Add to Cart
            </button>
        `;

        card.querySelector("h3").textContent = product.name;

        card.querySelector(".stock-status").textContent =
            Number(product.stock) > 0
                ? "In Stock: " + product.stock
                : "Out of Stock";

        const button = card.querySelector(".add-cart-button");

        if (Number(product.stock) <= 0) {

            button.disabled = true;

            button.textContent = "Out of Stock";

        }

        button.addEventListener("click", function(event) {

            event.stopPropagation();

            const added = addToCart(
                product.name,
                product.price,
                product.image
            );

            if (added) {

                showAddedButton(button);

            }

        });

        card.addEventListener("click", function() {

            showProduct(
                product.name,
                product.price,
                product.image,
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

    const item = cart.find(p => p.name === name);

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

            name: name,
            price: Number(price),
            image: image,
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

    // FLOATING CART BUTTON

    const floatingButton = document.getElementById("floating-cart-button");

    const floatingCount = document.getElementById("floating-cart-count");

    if (floatingButton && floatingCount) {

        const itemCount = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        floatingCount.textContent = itemCount;

        floatingButton.style.display =
            itemCount > 0 ? "block" : "none";

    }

    // CART DISPLAY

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

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <img src="${item.image}" alt="">

            <div class="cart-info">

                <h3></h3>

                <p>Rs. ${Number(item.price).toLocaleString()}</p>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                </div>

            </div>

            <div class="cart-actions">

                <strong>Rs. ${(item.price * item.quantity).toLocaleString()}</strong>

                <button class="remove-button" onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

        itemElement.querySelector("h3").textContent = item.name;

        cartItems.appendChild(itemElement);

    });

    totalElement.innerText = "Rs. " + total.toLocaleString();

}


// =====================================
// FLOATING VIEW CART BUTTON ACTION
// =====================================

function goToCart() {

    const details = document.getElementById("product-details");

    const main = document.getElementById("main-content");

    const cartSection = document.getElementById("cart");

    if (details) {

        details.style.display = "none";

    }

    if (main) {

        main.style.display = "block";

    }

    if (cartSection) {

        cartSection.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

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

    const main = document.getElementById("main-content");

    const details = document.getElementById("product-details");

    if (main) main.style.display = "none";

    if (details) details.style.display = "block";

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

        const added = addToCart(name, price, image);

        if (added) {

            detailButton.textContent = "Added to Cart ✓";

            setTimeout(function() {

                detailButton.textContent = "Add to Cart 🛒";

            }, 2000);

        }

    };

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// =====================================
// CLOSE PRODUCT
// =====================================

function closeProduct() {

    const details = document.getElementById("product-details");

    const main = document.getElementById("main-content");

    if (details) details.style.display = "none";

    if (main) main.style.display = "block";

    const shop = document.getElementById("shop");

    if (shop) {

        shop.scrollIntoView({

            behavior: "smooth"

        });

    }

}


// =====================================
// CUSTOMER ORDER SYSTEM
// FIREBASE + AUTHENTICATION
// =====================================

const orderForm = document.getElementById("order-form");

if (orderForm) {

    orderForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = orderForm.querySelector('[type="submit"]');

        const checkoutMessage = document.getElementById("checkout-message");

        const user = auth.currentUser;

        if (!user) {

            if (checkoutMessage) {

                checkoutMessage.style.color = "#b45309";

                checkoutMessage.textContent =
                    "Please login to your account before placing an order.";

            }

            alert("Please login to your account first.");

            window.location.href = "login.html";

            return;

        }

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const customerAddress =
            document.getElementById("customer-address").value.trim();

        if (!customerName || !customerPhone || !customerAddress) {

            alert("Please enter all customer details!");

            return;

        }

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        for (const item of cart) {

            const product = products.find(p => p.name === item.name);

            if (!product || item.quantity > Number(product.stock)) {

                alert(
                    item.name +
                    " does not have enough stock. Please update your cart."
                );

                return;

            }

        }

        const orderItems = cart.map(item => ({

            name: item.name,
            price: Number(item.price),
            quantity: Number(item.quantity)

        }));

        const total = orderItems.reduce(

            (sum, item) => sum + item.price * item.quantity,

            0

        );

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.textContent = "Submitting Order...";

        }

        if (checkoutMessage) {

            checkoutMessage.style.color = "#315c3b";

            checkoutMessage.textContent = "Submitting your order...";

        }

        try {

            const order = {

                userId: user.uid,
                customerName: customerName,
                customerPhone: customerPhone,
                customerAddress: customerAddress,
                items: orderItems,
                total: total,
                status: "Pending",
                createdAt: firebase.firestore.FieldValue.serverTimestamp()

            };

            const orderRef = await db.collection("orders").add(order);

            clearCart();

            orderForm.reset();

            alert(
                "Your order was placed successfully!\n\n" +
                "Order ID: " + orderRef.id +
                "\n\nYou can view your order in My Account."
            );

            window.location.href = "account.html";

        } catch (error) {

            console.error("Order Save Error:", error);

            if (checkoutMessage) {

                checkoutMessage.style.color = "red";

                checkoutMessage.textContent =
                    "Order could not be saved. Please try again.";

            }

            alert(
                "Order could not be saved. Please try again.\n\n" +
                "Error: " + error.message
            );

        } finally {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.textContent = "Place Order";

            }

        }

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
// WEBSITE START
// =====================================

auth.onAuthStateChanged(function(user) {

    updateCustomerHeader(user);

    const nameInput = document.getElementById("customer-name");

    if (user && nameInput && user.displayName && !nameInput.value) {

        nameInput.value = user.displayName;

    }

});

updateCart();

loadProductsFromFirebase();
