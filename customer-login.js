
// =====================================
// LITTLEORBS CUSTOMER LOGIN
// =====================================

window.customerLogin = async function () {

    const email = document.getElementById("customer-email").value.trim();
    const password = document.getElementById("customer-password").value;

    const message = document.getElementById("customer-login-message");
    const button = document.getElementById("customer-login-button");

    message.style.color = "#315c3b";

    if (!email || !password) {
        message.textContent = "Please enter your email and password.";
        return;
    }

    if (!window.auth) {
        message.style.color = "red";
        message.textContent = "Firebase Authentication is not connected.";
        return;
    }

    button.disabled = true;
    button.textContent = "Logging in...";

    try {

        await window.auth.signInWithEmailAndPassword(email, password);

        message.style.color = "#315c3b";
        message.textContent = "Login successful!";

        window.location.href = "account.html";

    } catch (error) {

        console.error("Customer Login Error:", error);

        message.style.color = "red";

        message.textContent =
            "ERROR CODE: " + (error.code || "Unknown") +
            " | MESSAGE: " + (error.message || "No message");

    } finally {

        button.disabled = false;
        button.textContent = "Login";

    }

};
