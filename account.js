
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

    if (!window.db) {
        container.innerHTML = "<p>Database connection unavailable.</p>";
        return;
    }

    unsubscribeCustomerOrders = window.db
        .collection("orders")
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
                <div class="customer-empty-orders">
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
            <div class="customer-empty-orders">
                <h3>No Orders Yet 🌱</h3>
                <p>You haven't placed any orders yet.</p>

                <a href="index.html#shop">
                    Explore Our Collection
                </a>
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

        // PRODUCTS

        const itemsHTML = (order.items || []).map(item => {

            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 0;
            const subtotal = price * quantity;

            return `
                <div class="customer-order-item">

                    <div class="order-product-info">

                        <strong>
                            ${escapeHTML(item.name)}
                        </strong>

                        <span>
                            Rs. ${price.toLocaleString()} × ${quantity}
                        </span>

                    </div>

                    <strong class="order-product-subtotal">
                        Rs. ${subtotal.toLocaleString()}
                    </strong>

                </div>
            `;

        }).join("");

        // ORDER CARD

        const orderElement = document.createElement("div");

        orderElement.className = "customer-order-card";

        orderElement.innerHTML = `

            <div class="customer-order-header">

                <div>
                    <span class="order-label">ORDER ID</span>

                    <h3>
                        #${escapeHTML(order.id)}
                    </h3>
                </div>

                <span class="customer-status ${getCustomerStatusClass(status)}">
                    ${escapeHTML(status)}
                </span>

            </div>

            <div class="customer-order-information">

                <div>
                    <span class="order-label">ORDER DATE</span>

                    <p>
                        ${escapeHTML(formatCustomerOrderDate(order.createdAt))}
                    </p>
                </div>

                <div>
                    <span class="order-label">CUSTOMER</span>

                    <p>
                        ${escapeHTML(order.customerName || "Not available")}
                    </p>
                </div>

                <div>
                    <span class="order-label">PHONE</span>

                    <p>
                        ${escapeHTML(order.customerPhone || "Not available")}
                    </p>
                </div>

                <div>
                    <span class="order-label">ADDRESS</span>

                    <p>
                        ${escapeHTML(order.customerAddress || "Not available")}
                    </p>
                </div>

            </div>

            <div class="customer-order-products">

                <h4>Ordered Products 🌿</h4>

                <div class="customer-order-items">

                    ${itemsHTML || "<p>No products found.</p>"}

                </div>

            </div>

            <div class="customer-order-footer">

                <span>Total Amount</span>

                <strong>
                    Rs. ${Number(order.total || 0).toLocaleString()}
                </strong>

            </div>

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

        if (!window.auth) {
            alert("Firebase Authentication is unavailable.");
            return;
        }

        await window.auth.signOut();

        window.location.replace("login.html");

    } catch (error) {

        console.error("Customer Logout Error:", error);

        alert("Logout failed. Please try again.");

    }

};

// =====================================
// CHECK CUSTOMER LOGIN
// =====================================

if (window.auth) {

    window.auth.onAuthStateChanged(user => {

        if (!user) {

            if (unsubscribeCustomerOrders) {
                unsubscribeCustomerOrders();
                unsubscribeCustomerOrders = null;
            }

            window.location.replace("login.html");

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

    }, error => {

        console.error("Authentication State Error:", error);

    });

} else {

    console.error("Firebase Authentication is not connected.");

}

console.log("LITTLEORBS CUSTOMER ACCOUNT SCRIPT LOADED");
