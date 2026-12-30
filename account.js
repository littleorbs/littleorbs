
// =====================================
// LITTLEORBS CUSTOMER ACCOUNT
// FIREBASE CUSTOMER ORDERS
// =====================================

let unsubscribeCustomerOrders = null;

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
// FORMAT DATE
// =====================================

function formatCustomerOrderDate(timestamp) {
    if (!timestamp || typeof timestamp.toDate !== "function") {
        return "Date unavailable";
    }

    return timestamp.toDate().toLocaleString();
}

// =====================================
// STATUS CLASS
// =====================================

function getCustomerStatusClass(status) {
    const classes = {
        Pending: "pending",
        Processing: "processing",
        Completed: "completed",
        Cancelled: "cancelled"
    };

    return classes[status] || "pending";
}

// =====================================
// LOAD CUSTOMER ORDERS
// =====================================

function loadCustomerOrders(user) {
    const container = document.getElementById("customer-orders");

    if (!container) return;

    container.innerHTML = "<p>Loading your orders...</p>";

    if (unsubscribeCustomerOrders) {
        unsubscribeCustomerOrders();
        unsubscribeCustomerOrders = null;
    }

    unsubscribeCustomerOrders = db.collection("orders")
        .where("userId", "==", user.uid)
        .onSnapshot(snapshot => {

            const customerOrders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            customerOrders.sort((a, b) => {
                const dateA = a.createdAt?.toDate
                    ? a.createdAt.toDate().getTime()
                    : 0;

                const dateB = b.createdAt?.toDate
                    ? b.createdAt.toDate().getTime()
                    : 0;

                return dateB - dateA;
            });

            renderCustomerOrders(customerOrders);

        }, error => {

            console.error("Customer Orders Error:", error);

            container.innerHTML = `
                <div class="admin-form">
                    <h3>Unable to Load Orders</h3>
                    <p>Please try again later.</p>
                </div>
            `;

        });
}

// =====================================
// RENDER CUSTOMER ORDERS
// =====================================

function renderCustomerOrders(customerOrders) {
    const container = document.getElementById("customer-orders");

    if (!container) return;

    container.innerHTML = "";

    if (customerOrders.length === 0) {
        container.innerHTML = `
            <div class="admin-form">
                <h3>No Orders Yet 🌱</h3>
                <p>You haven't placed any orders yet.</p>
                <a href="index.html#shop">Explore Our Collection</a>
            </div>
        `;

        return;
    }

    customerOrders.forEach(order => {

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
                <div class="customer-order-item">
                    <span>
                        ${escapeHTML(item.name)}
                        x ${quantity}
                    </span>

                    <strong>
                        Rs. ${subtotal.toLocaleString()}
                    </strong>
                </div>
            `;

        }).join("");

        const orderElement = document.createElement("div");

        orderElement.className = "admin-order customer-order";

        orderElement.innerHTML = `
            <div class="customer-order-header">

                <h3>
                    Order #${escapeHTML(order.id)}
                </h3>

                <span class="customer-status ${getCustomerStatusClass(status)}">
                    ${escapeHTML(status)}
                </span>

            </div>

            <p>
                <strong>Date:</strong>
                ${escapeHTML(formatCustomerOrderDate(order.createdAt))}
            </p>

            <p>
                <strong>Customer:</strong>
                ${escapeHTML(order.customerName || "Not available")}
            </p>

            <p>
                <strong>Phone:</strong>
                ${escapeHTML(order.customerPhone || "Not available")}
            </p>

            <p>
                <strong>Address:</strong>
                ${escapeHTML(order.customerAddress || "Not available")}
            </p>

            <hr>

            <h4>Ordered Products</h4>

            <div class="customer-order-items">
                ${itemsHTML || "<p>No products found.</p>"}
            </div>

            <hr>

            <h3 class="customer-order-total">
                Total: Rs. ${Number(order.total || 0).toLocaleString()}
            </h3>
        `;

        container.appendChild(orderElement);

    });
}

// =====================================
// CUSTOMER LOGOUT
// =====================================

window.customerLogout = async function() {

    try {

        if (unsubscribeCustomerOrders) {
            unsubscribeCustomerOrders();
            unsubscribeCustomerOrders = null;
        }

        await auth.signOut();

        window.location.href = "login.html";

    } catch (error) {

        console.error("Customer Logout Error:", error);

        alert("Logout failed. Please try again.");

    }

};

// =====================================
// CHECK CUSTOMER LOGIN
// =====================================

auth.onAuthStateChanged(user => {

    if (!user) {

        if (unsubscribeCustomerOrders) {
            unsubscribeCustomerOrders();
            unsubscribeCustomerOrders = null;
        }

        window.location.href = "login.html";

        return;
    }

    const nameElement = document.getElementById("account-name");
    const emailElement = document.getElementById("account-email");

    if (nameElement) {
        nameElement.textContent = user.displayName || "Customer";
    }

    if (emailElement) {
        emailElement.textContent = user.email || "";
    }

    loadCustomerOrders(user);

});
