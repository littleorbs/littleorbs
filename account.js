
// =====================================
// LITTLEORBS CUSTOMER ACCOUNT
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

            container.innerHTML =
                "<p>Unable to load orders. Please try again later.</p>";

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

        const itemsHTML = (order.items || []).map(item => `
            <p>
                ${escapeHTML(item.name)}
                x ${Number(item.quantity) || 0}
                - Rs. ${
                    (
                        (Number(item.price) || 0) *
                        (Number(item.quantity) || 0)
                    ).toLocaleString()
                }
            </p>
        `).join("");

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Completed",
            "Cancelled"
        ];

        const status = allowedStatuses.includes(order.status)
            ? order.status
            : "Pending";

        const orderElement = document.createElement("div");

        orderElement.className = "admin-order";

        orderElement.innerHTML = `
            <h3>Order #${escapeHTML(order.id)}</h3>

            <p>
                <strong>Date:</strong>
                ${escapeHTML(formatCustomerOrderDate(order.createdAt))}
            </p>

            <hr>

            <h4>Ordered Products</h4>

            ${itemsHTML || "<p>No products found.</p>"}

            <h3>
                Total: Rs.
                ${Number(order.total || 0).toLocaleString()}
            </h3>

            <p>
                <strong>Order Status:</strong>
                ${escapeHTML(status)}
            </p>
        `;

        container.appendChild(orderElement);

    });

}

// =====================================
// CUSTOMER LOGOUT
// =====================================

window.customerLogout = async function () {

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
