```javascript
// =====================================
// LITTLEORBS FIREBASE CONNECTION
// DIAGNOSTIC VERSION
// =====================================

alert("FIREBASE.JS FILE STARTED!");

console.log("Firebase JS execution started.");

// =====================================
// FIREBASE CONFIGURATION
// =====================================

const littleOrbsFirebaseConfig = {
    apiKey: "AIzaSyD-F3RqtknBkneFW9SOXG1zfFwBJxBWniY",
    authDomain: "littleorbs-bf13d.firebaseapp.com",
    projectId: "littleorbs-bf13d",
    storageBucket: "littleorbs-bf13d.firebasestorage.app",
    messagingSenderId: "991572847756",
    appId: "1:991572847756:web:76f1cb73f7fa698aa39fa9",
    measurementId: "G-LYKHE90MY3"
};

// =====================================
// CHECK FIREBASE SDK
// =====================================

if (typeof firebase === "undefined") {
    throw new Error("Firebase SDK is not loaded.");
}

// =====================================
// INITIALIZE FIREBASE
// =====================================

try {

    if (!firebase.apps.length) {
        firebase.initializeApp(littleOrbsFirebaseConfig);
    }

    console.log("Firebase App initialized.");

    // =====================================
    // FIRESTORE
    // =====================================

    window.db = firebase.firestore();

    console.log(
        "Firestore status:",
        typeof window.db
    );

    // =====================================
    // FIREBASE AUTHENTICATION
    // =====================================

    window.auth = firebase.auth();

    console.log(
        "Authentication status:",
        typeof window.auth
    );

    alert(
        "AUTH CREATED: " +
        typeof window.auth
    );

    console.log("LittleOrbs Firebase Connected!");

} catch (error) {

    window.firebaseInitError = error.message;

    console.error(
        "FIREBASE INITIALIZATION ERROR:",
        error
    );

    alert(
        "FIREBASE ERROR:\n" +
        error.message
    );

}
```
