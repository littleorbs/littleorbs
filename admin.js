
/* =====================================
   LITTLEORBS ADMIN DASHBOARD
   FIREBASE PRODUCT + ORDER MANAGEMENT
===================================== */

let products = [];
let orders = [];

let unsubscribeProducts = null;
let unsubscribeOrders = null;

// =====================================
// HELPER
// =====================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// =====================================
// LOAD PRODUCTS
// =====================================

function displayProducts() {
    const container = document.getElementById("admin-products");

    if (!container || unsubscribeProducts) return;

    container.innerHTML = "<p>Loading products...</p>";

    unsubscribeProducts = db.collection("products")
        .onSnapshot(snapshot => {
            products = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            renderProducts();
        }, error => {
            console.error("Product Loading Error:", error);
            container.innerHTML =
                "<p>Unable to load products. Check Firestore permissions.</p>";
        });
}

// =====================================
// RENDER PRODUCTS
// =====================================

function renderProducts() {
    const container = document.getElementById("admin-products");

    if (!container) return;

    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p>No products available.</p>";
        updateStatistics();
        return;
    }

    products.forEach((product, index) => {
        const imageHTML = product.image
            ? `<img src="${escapeHTML(product.image)}"
                style="width:150px;height:150px;object-fit:cover;border-radius:10px;"
                alt="${escapeHTML(product.name)}">`
            : "<p>No Image</p>";

        container.innerHTML += `
            <div class="admin-product">
                ${imageHTML}

                <h3>${escapeHTML(product.name)}</h3>

                <p>Price: Rs. ${Number(product.price) || 0}</p>
                <p>Stock: ${Number(product.stock) || 0}</p>
                <p>Category: ${escapeHTML(product.category || "garden")}</p>
                <p>Description: ${escapeHTML(product.description || "")}</p>

                <button onclick="editProduct(${index})">Edit</button>
                <button onclick="deleteProduct(${index})">Delete</button>
            </div>
        `;
    });

    updateStatistics();
}

// =====================================
// PRODUCT STATISTICS
// =====================================

function updateStatistics() {
    const totalProducts = document.getElementById("total-products");
    const totalStock = document.getElementById("total-stock");
    const outOfStock = document.getElementById("out-of-stock");

    if (totalProducts) {
        totalProducts.textContent = products.length;
    }

    if (totalStock) {
        totalStock.textContent = products.reduce(
            (total, product) => total + Number(product.stock || 0), 0
        );
    }

    if (outOfStock) {
        outOfStock.textContent = products.filter(
            product => Number(product.stock) === 0
        ).length;
    }
}

// =====================================
// ADD PRODUCT
// =====================================

async function addProduct() {
    const name = document.getElementById("product-name").value.trim();
    const priceInput = document.getElementById("product-price").value;
    const stockInput = document.getElementById("product-stock").value;
    const category = document.getElementById("product-category").value;
    const description = document.getElementById("product-description").value.trim();
    const image = document.getElementById("product-image").value.trim();

    const price = Number(priceInput);
    const stock = Number(stockInput);

    if (
        !name ||
        priceInput === "" ||
        !Number.isFinite(price) ||
        price <= 0 ||
        stockInput === "" ||
        !Number.isInteger(stock) ||
        stock < 0 ||
        !description
    ) {
        alert("Please enter valid product details!");
        return;
    }

    if (!["garden", "green", "forest"].includes(category)) {
        alert("Invalid category!");
        return;
    }

    if (image) {
        try {
            const url = new URL(image);

            if (!["https:", "http:"].includes(url.protocol)) {
                alert("Please enter a valid image URL!");
                return;
            }
        } catch {
            alert("Please enter a valid image URL!");
            return;
        }
    }

    if (products.some(product =>
        product.name.toLowerCase() === name.toLowerCase()
    )) {
        alert("This product already exists!");
        return;
    }

    const newProduct = {
        name,
        price,
        stock,
        image,
        category,
        description
    };

    try {
        await db.collection("products").add(newProduct);

        document.getElementById("product-name").value = "";
        document.getElementById("product-price").value = "";
        document.getElementById("product-stock").value = "";
        document.getElementById("product-category").value = "garden";
        document.getElementById("product-description").value = "";
        document.getElementById("product-image").value = "";

        alert("Product added successfully!");
    } catch (error) {
        console.error("Add Product Error:", error);
        alert("Product could not be added. Check Firestore permissions.");
    }
}

// =====================================
// EDIT PRODUCT
// =====================================

async function editProduct(index) {
    const product = products[index];

    if (!product) return;

    const newName = prompt("Product Name:", product.name);
    if (newName === null || !newName.trim()) return;

    const newPrice = prompt("Product Price:", product.price);
    if (newPrice === null || newPrice.trim() === "") return;

    const newStock = prompt("Product Stock:", product.stock);
    if (newStock === null || newStock.trim() === "") return;

    const newCategory = prompt(
        "Category: garden, green, forest",
        product.category || "garden"
    );
    if (newCategory === null) return;

    const newDescription = prompt(
        "Product Description:",
        product.description || ""
    );
    if (newDescription === null || !newDescription.trim()) return;

    const newImage = prompt(
        "Product Image URL:",
        product.image || ""
    );
    if (newImage === null) return;

    const name = newName.trim();
    const price = Number(newPrice);
    const stock = Number(newStock);
    const category = newCategory.trim().toLowerCase();
    const description = newDescription.trim();
    const image = newImage.trim();

    if (
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {
        alert("Invalid price or stock!");
        return;
    }

    if (!["garden", "green", "forest"].includes(category)) {
        alert("Invalid category!");
        return;
    }

    if (image) {
        try {
            const url = new URL(image);

            if (!["https:", "http:"].includes(url.protocol)) {
                alert("Invalid image URL!");
                return;
            }
        } catch {
            alert("Invalid image URL!");
            return;
        }
    }

    if (products.some((p, i) =>
        i !== index &&
        p.name.toLowerCase() === name.toLowerCase()
    )) {
        alert("This product name already exists!");
        return;
    }

    const updatedProduct = {
        name,
        price,
        stock,
        category,
        description,
        image
    };

    try {
        await db.collection("products")
            .doc(product.id)
            .update(updatedProduct);

        alert("Product updated successfully!");
    } catch (error) {
        console.error("Edit Product Error:", error);
        alert("Product could not be updated. Check Firestore permissions.");
    }
}

// =====================================
// DELETE PRODUCT
// =====================================

async function deleteProduct(index) {
    const product = products[index];

    if (!product) return;

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    try {
        await db.collection("products")
            .doc(product.id)
            .delete();

        alert("Product deleted successfully!");
    } catch (error) {
        console.error("Delete Product Error:", error);
        alert("Product could not be deleted. Check Firestore permissions.");
    }
}

// =====================================
// LOAD ORDERS
// =====================================

function displayOrders() {
    const container = document.getElementById("admin-orders");

    if (!container || unsubscribeOrders) return;

    container.innerHTML = "<p>Loading orders...</p>";

    unsubscribeOrders = db.collection("orders")
        .onSnapshot(snapshot => {
            orders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            orders.sort((a, b) => {
                const dateA = a.createdAt?.toDate
                    ? a.createdAt.toDate().getTime()
                    : 0;

                const dateB = b.createdAt?.toDate
                    ? b.createdAt.toDate().getTime()
                    : 0;

                return dateB - dateA;
            });

            renderOrders();
        }, error => {
            console.error("Order Loading Error:", error);

            container.innerHTML =
                "<p>Unable to load orders. Check Firestore permissions.</p>";
        });
}

// =====================================
// FORMAT DATE
// =====================================

function formatOrderDate(timestamp) {
    if (!timestamp || typeof timestamp.toDate !== "function") {
        return "Date unavailable";
    }

    return timestamp.toDate().toLocaleString();
}

// =====================================
// ORDER STATISTICS
// =====================================

function updateOrderStatistics() {
    const totalOrders = document.getElementById("total-orders");
    const pendingOrders = document.getElementById("pending-orders");
    const completedOrders = document.getElementById("completed-orders");

    if (totalOrders) {
        totalOrders.textContent = orders.length;
    }

    if (pendingOrders) {
        pendingOrders.textContent = orders.filter(
            order => order.status === "Pending"
        ).length;
    }

    if (completedOrders) {
        completedOrders.textContent = orders.filter(
            order => order.status === "Completed"
        ).length;
    }
}

// =====================================
// ORDER STATUS CLASS
// =====================================

function getOrderStatusClass(status) {
    const classes = {
        Pending: "pending",
        Processing: "processing",
        Completed: "completed",
        Cancelled: "cancelled"
    };

    return classes[status] || "pending";
}

// =====================================
// RENDER SMALL ORDER CARDS
// =====================================

function renderOrders() {
    const container = document.getElementById("admin-orders");

    if (!container) return;

    container.innerHTML = "";

    updateOrderStatistics();

    if (orders.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    orders.forEach(order => {
        const allowedStatuses = [
            "Pending",
            "Processing",
            "Completed",
            "Cancelled"
        ];

        const status = allowedStatuses.includes(order.status)
            ? order.status
            : "Pending";

        const itemsHTML = (order.items || []).map(item => {
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 0;
            const subtotal = price * quantity;

            return `
                <div class="admin-order-item">
                    <span>
                        ${escapeHTML(item.name)} × ${quantity}
                    </span>

                    <strong>
                        Rs. ${subtotal.toLocaleString()}
                    </strong>
                </div>
            `;
        }).join("");

        const orderElement = document.createElement("div");

        orderElement.className = "admin-order-card";

        orderElement.innerHTML = `
            <div class="admin-order-card-header">
                <div>
                    <span class="admin-order-label">ORDER</span>
                    <h3>#${escapeHTML(order.id)}</h3>
                </div>

                <span class="admin-order-status ${getOrderStatusClass(status)}">
                    ${escapeHTML(status)}
                </span>
            </div>

            <div class="admin-order-card-info">
                <p>
                    <strong>Customer</strong>
                    <span>${escapeHTML(order.customerName || "N/A")}</span>
                </p>

                <p>
                    <strong>Phone</strong>
                    <span>${escapeHTML(order.customerPhone || "N/A")}</span>
                </p>

                <p>
                    <strong>Address</strong>
                    <span>${escapeHTML(order.customerAddress || "N/A")}</span>
                </p>

                <p>
                    <strong>Date</strong>
                    <span>${escapeHTML(formatOrderDate(order.createdAt))}</span>
                </p>
            </div>

            <div class="admin-order-card-products">
                <h4>Ordered Products</h4>

                ${itemsHTML || "<p>No products found.</p>"}
            </div>

            <div class="admin-order-card-total">
                <span>Total</span>
                <strong>
                    Rs. ${Number(order.total || 0).toLocaleString()}
                </strong>
            </div>

            <div class="admin-order-card-actions">
                <label>Update Status</label>

                <select class="order-status">
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <button type="button" class="delete-order-button">
                    Delete Order
                </button>
            </div>
        `;

        const statusSelect = orderElement.querySelector(".order-status");

        statusSelect.value = status;

        statusSelect.addEventListener("change", function() {
            changeOrderStatus(order.id, this.value);
        });

        orderElement.querySelector(".delete-order-button")
            .addEventListener("click", function() {
                deleteOrder(order.id);
            });

        container.appendChild(orderElement);
    });
}

// =====================================
// CHANGE ORDER STATUS
// =====================================

async function changeOrderStatus(id, newStatus) {
    const allowedStatuses = [
        "Pending",
        "Processing",
        "Completed",
        "Cancelled"
    ];

    if (!allowedStatuses.includes(newStatus)) {
        alert("Invalid order status!");
        return;
    }

    try {
        await db.collection("orders")
            .doc(id)
            .update({
                status: newStatus
            });

        alert("Order status updated!");
    } catch (error) {
        console.error("Change Order Status Error:", error);
        alert("Order status could not be updated.");
    }
}

// =====================================
// DELETE ORDER
// =====================================

async function deleteOrder(id) {
    if (!confirm("Are you sure you want to delete this order?")) {
        return;
    }

    try {
        await db.collection("orders")
            .doc(id)
            .delete();

        alert("Order deleted successfully!");
    } catch (error) {
        console.error("Delete Order Error:", error);
        alert("Order could not be deleted.");
    }
}
