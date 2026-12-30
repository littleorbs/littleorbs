
// =====================================
// LITTLEORBS CUSTOMER LOGIN
// =====================================

window.customerLogin = async function () {

    const email = document
        .getElementById("customer-email")
        .value.trim();

    const password = document
        .getElementById("customer-password")
        .value;

    const staySignedInElement =
        document.getElementById("stay-signed-in");

    const message =
        document.getElementById("customer-login-message");

    const button =
        document.getElementById("customer-login-button");

    // CHECK EMPTY FIELDS

    if (!email || !password) {

        message.style.color = "red";

        message.textContent =
            "Please enter your email and password.";

        return;
    }

    // CHECK FIREBASE

    if (!window.auth) {

        message.style.color = "red";

        message.textContent =
            "Firebase Authentication is not connected.";

        console.error("Firebase Auth unavailable.");

        return;
    }

    button.disabled = true;

    button.textContent = "Logging in...";

    message.textContent = "";

    try {

        // STAY SIGNED IN

        const staySignedIn = staySignedInElement
            ? staySignedInElement.checked
            : true;

        const persistence = staySignedIn
            ? firebase.auth.Auth.Persistence.LOCAL
            : firebase.auth.Auth.Persistence.SESSION;

        await window.auth.setPersistence(persistence);

        // CUSTOMER LOGIN

        await window.auth.signInWithEmailAndPassword(
            email,
            password
        );

        message.style.color = "#315c3b";

        message.textContent = "Login successful!";

        // REDIRECT TO HOME PAGE

        window.location.replace("index.html");

    } catch (error) {

        console.error("Customer Login Error:", error);

        message.style.color = "red";

        if (
            error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found"
        ) {

            message.textContent =
                "Incorrect email or password.";

        } else if (
            error.code === "auth/invalid-email"
        ) {

            message.textContent =
                "Please enter a valid email address.";

        } else if (
            error.code === "auth/network-request-failed"
        ) {

            message.textContent =
                "Network error. Please check your internet connection.";

        } else {

            message.textContent =
                "ERROR: " +
                (error.code || "Unknown") +
                " - " +
                (error.message || "No message");

        }

    } finally {

        button.disabled = false;

        button.textContent = "Login";

    }

};

// =====================================
// SCRIPT TEST
// =====================================

console.log(
    "LITTLEORBS CUSTOMER LOGIN SCRIPT LOADED"
);
