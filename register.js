```javascript
// =====================================
// LITTLEORBS CUSTOMER REGISTRATION
// FIREBASE AUTHENTICATION
// =====================================

window.registerCustomer = async function () {

    const name = document.getElementById("register-name").value.trim();

    const email = document.getElementById("register-email").value.trim();

    const password = document.getElementById("register-password").value;

    const confirmPassword = document.getElementById("register-confirm-password").value;

    const message = document.getElementById("register-message");

    const button = document.getElementById("register-button");

    // =====================================
    // MESSAGE HELPER
    // =====================================

    function showMessage(text, color = "red") {

        message.style.color = color;
        message.textContent = text;

    }

    // =====================================
    // CHECK EMPTY FIELDS
    // =====================================

    if (!name || !email || !password || !confirmPassword) {

        showMessage("Please fill in all fields.");

        return;

    }

    // =====================================
    // CHECK FIREBASE AUTHENTICATION
    // =====================================

    if (
        typeof firebase === "undefined" ||
        !window.auth
    ) {

        showMessage(
            "Firebase Authentication is not connected."
        );

        console.error("Firebase Auth is unavailable.");

        return;

    }

    // =====================================
    // CHECK PASSWORD LENGTH
    // =====================================

    if (password.length < 6) {

        showMessage(
            "Password must contain at least 6 characters."
        );

        return;

    }

    // =====================================
    // CHECK PASSWORD MATCH
    // =====================================

    if (password !== confirmPassword) {

        showMessage("Passwords do not match.");

        return;

    }

    // =====================================
    // BUTTON LOADING
    // =====================================

    button.disabled = true;

    button.textContent = "Creating Account...";

    // =====================================
    // CREATE ACCOUNT
    // =====================================

    try {

        const result = await window.auth.createUserWithEmailAndPassword(
            email,
            password
        );

        // SAVE CUSTOMER NAME

        await result.user.updateProfile({

            displayName: name

        });

        showMessage(
            "Account created successfully!",
            "#315c3b"
        );

        // GO TO ACCOUNT PAGE

        window.location.href = "account.html";

    } catch (error) {

        console.error(
            "Registration Error:",
            error
        );

        switch (error.code) {

            case "auth/email-already-in-use":

                showMessage(
                    "This email is already registered."
                );

                break;

            case "auth/invalid-email":

                showMessage(
                    "Please enter a valid email address."
                );

                break;

            case "auth/weak-password":

                showMessage(
                    "Please choose a stronger password."
                );

                break;

            case "auth/network-request-failed":

                showMessage(
                    "Network error. Please check your internet connection."
                );

                break;

            case "auth/operation-not-allowed":

                showMessage(
                    "Email and Password registration is disabled."
                );

                break;

            default:

                showMessage(
                    "Registration failed: " + error.message
                );

        }

    } finally {

        button.disabled = false;

        button.textContent = "Create Account";

    }

};
```
