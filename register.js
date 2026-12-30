
window.registerCustomer = async function () {

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm-password").value;

    const message = document.getElementById("register-message");
    const button = document.getElementById("register-button");

    function showMessage(text, color = "red") {
        message.style.color = color;
        message.textContent = text;
    }

    if (!name || !email || !password || !confirmPassword) {
        showMessage("Please fill in all fields.");
        return;
    }

    if (!window.auth) {
        showMessage("Firebase Authentication is not connected.");
        console.error("Firebase Auth unavailable:", window.firebaseInitError);
        return;
    }

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    button.disabled = true;
    button.textContent = "Creating Account...";

    try {

        const result = await window.auth.createUserWithEmailAndPassword(
            email,
            password
        );

        await result.user.updateProfile({
            displayName: name
        });

        showMessage("Account created successfully!", "#315c3b");

        window.location.href = "account.html";

    } catch (error) {

        console.error("Registration Error:", error);

        const errors = {
            "auth/email-already-in-use": "This email is already registered.",
            "auth/invalid-email": "Please enter a valid email address.",
            "auth/weak-password": "Please choose a stronger password.",
            "auth/network-request-failed": "Network error. Please check your internet connection.",
            "auth/operation-not-allowed": "Email and Password registration is disabled."
        };

        showMessage(errors[error.code] || "Registration failed: " + error.message);

    } finally {

        button.disabled = false;
        button.textContent = "Create Account";

    }
};
