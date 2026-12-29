
// =====================================
// LITTLEORBS ADMIN LOGIN
// =====================================

const adminEmail = "contact.littleorbs@gmail.com";

// LOGIN
window.adminLogin = async function () {

    const email = document.getElementById("admin-email").value.trim();
    const password = document.getElementById("admin-password").value;
    const message = document.getElementById("login-message");

    message.style.color = "#315c3b";
    message.textContent = "Logging in...";

    try {

        const result = await auth.signInWithEmailAndPassword(
            email,
            password
        );

        if (result.user.email.toLowerCase() !== adminEmail.toLowerCase()) {

            await auth.signOut();

            message.style.color = "red";
            message.textContent = "You are not authorized as admin.";

            return;
        }

        message.textContent = "Login successful!";

    } catch (error) {

        console.error("Login Error:", error);

        message.style.color = "red";
        message.textContent = error.message;

    }
};


// LOGOUT
window.adminLogout = async function () {

    try {
        await auth.signOut();
    } catch (error) {
        console.error(error);
    }

};


// CHECK LOGIN
auth.onAuthStateChanged((user) => {

    const loginSection = document.getElementById("login-section");
    const dashboardSection = document.getElementById("dashboard-section");

    if (user && user.email &&
        user.email.toLowerCase() === adminEmail.toLowerCase()) {

        loginSection.style.display = "none";
        dashboardSection.style.display = "block";

        if (typeof displayProducts === "function") {
            displayProducts();
        }

        if (typeof displayOrders === "function") {
            displayOrders();
        }

    } else {

        loginSection.style.display = "flex";
        dashboardSection.style.display = "none";

    }

});
