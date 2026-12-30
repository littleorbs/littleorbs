```javascript
// =====================================
// LITTLEORBS CUSTOMER LOGIN
// =====================================

window.customerLogin = async function () {

    const email =
        document.getElementById("customer-email").value.trim();

    const password =
        document.getElementById("customer-password").value;

    const staySignedIn =
        document.getElementById("stay-signed-in").checked;

    const message =
        document.getElementById("customer-login-message");

    const button =
        document.getElementById("customer-login-button");

    message.style.color = "#315c3b";

    // CHECK EMPTY FIELDS
    if (!email || !password) {

        message.textContent =
            "Please enter your email and password.";

        return;
    }

    // CHECK FIREBASE AUTHENTICATION
    if (!window.auth) {

        message.style.color = "red";

        message.textContent =
            "Firebase Authentication is not connected.";

        return;
    }

    button.disabled = true;
    button.textContent = "Logging in...";

    try {

        // =====================================
        // SET FIREBASE LOGIN PERSISTENCE
        // =====================================

        if (staySignedIn) {

            await window.auth.setPersistence(
                firebase.auth.Auth.Persistence.LOCAL
            );

        } else {

            await window.auth.setPersistence(
                firebase.auth.Auth.Persistence.SESSION
            );

        }

        // =====================================
        // CUSTOMER LOGIN
        // =====================================

        await window.auth.signInWithEmailAndPassword(
            email,
            password
        );

        message.style.color = "#315c3b";

        message.textContent =
            "Login successful!";

        // =====================================
        // GO TO CUSTOMER ACCOUNT PAGE
        // =====================================

        window.location.href = "account.html";

    } catch (error) {

        console.error(
            "Customer Login Error:",
            error
        );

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
                "ERROR CODE: " +
                (error.code || "Unknown") +
                " | MESSAGE: " +
                (error.message || "No message");

        }

    } finally {

        button.disabled = false;

        button.textContent = "Login";

    }

};
```
