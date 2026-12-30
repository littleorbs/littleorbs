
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

    button.disabled = true;
    button.textContent = "Logging in...";

    try {

        await auth.signInWithEmailAndPassword(email, password);

        message.style.color = "#315c3b";
        message.textContent = "Login successful!";

        window.location.href = "account.html";

    } catch (error) {

        console.error("Customer Login Error:", error);

        message.style.color = "red";

        if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found"
        ) {

            message.textContent = "Incorrect email or password.";

        } else if (error.code === "auth/invalid-email") {

            message.textContent = "Please enter a valid email.";

        } else if (error.code === "auth/user-disabled") {

            message.textContent = "This account has been disabled.";

        } else {

            message.textContent =
                "ERROR CODE: " + (error.code || "Unknown") +
                " | MESSAGE: " + (error.message || "No message");

        }

    } finally {

        button.disabled = false;
        button.textContent = "Login";

    }

};
