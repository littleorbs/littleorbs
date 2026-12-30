
// =====================================
// LITTLEORBS CUSTOMER REGISTRATION
// =====================================

window.registerCustomer = async function () {

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm-password").value;

    const message = document.getElementById("register-message");
    const button = document.getElementById("register-button");

    message.style.color = "#315c3b";

    if (!name || !email || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must contain at least 6 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match.";
        return;
    }

    button.disabled = true;
    button.textContent = "Creating Account...";

    try {

        const result = await auth.createUserWithEmailAndPassword(
            email,
            password
        );

        await result.user.updateProfile({
            displayName: name
        });

        message.style.color = "#315c3b";
        message.textContent = "Account created successfully!";

        window.location.href = "account.html";

    } catch (error) {

        console.error("Registration Error:", error);

        message.style.color = "red";

        if (error.code === "auth/email-already-in-use") {
            message.textContent = "This email is already registered.";
        } else if (error.code === "auth/invalid-email") {
            message.textContent = "Please enter a valid email address.";
        } else if (error.code === "auth/weak-password") {
            message.textContent = "Please choose a stronger password.";
        } else {
            message.textContent = "Registration failed. Please try again.";
        }

    } finally {

        button.disabled = false;
        button.textContent = "Create Account";

    }

};
