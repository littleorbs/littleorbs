```javascript
// =====================================
// LITTLEORBS CUSTOMER LOGIN
// =====================================

window.customerLogin = async function () {

    const email = document.getElementById("customer-email").value.trim();
    const password = document.getElementById("customer-password").value;
    const staySignedIn = document.getElementById("stay-signed-in").checked;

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

        // LOGIN PERSISTENCE
        if (staySignedIn) {
            await window.auth.setPersistence(
                firebase.auth.Auth.Persistence.LOCAL
            );
        } else {
            await window.auth.setPersistence(
                firebase.auth.Auth.Persistence.SESSION
            );
        }

        // SIGN IN
        const result = await window.auth.signInWithEmailAndPassword(
            email,
            password
        );

        console.log("LOGIN SUCCESS:", result.user.uid);

        message.style.color = "#315c3b";
        message.textContent = "Login successful!";

        window.location.replace("account.html");

    } catch (error) {

        console.error("LOGIN ERROR:", error);

        message.style.color = "red";

        if (error.code === "auth/invalid-credential" ||
            error.code === "auth/wrong-password" ||
            error.code === "auth/user-not-found") {

            message.textContent = "Incorrect email or password.";

        } else if (error.code === "auth/invalid-email") {

            message.textContent = "Please enter a valid email address.";

        } else {

            message.textContent =
                (error.code || "ERROR") + ": " +
                (error.message || "Unknown error");
        }

    } finally {

        button.disabled = false;
        button.textContent = "Login";

    }
};

console.log("LITTLEORBS CUSTOMER LOGIN SCRIPT LOADED");
```
