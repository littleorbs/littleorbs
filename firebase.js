```javascript
// =====================================
// LITTLEORBS FIREBASE CONNECTION
// =====================================

alert("FIREBASE.JS STARTED!");

console.log("LittleOrbs Firebase initialization started.");

// =====================================
// FIREBASE CONFIGURATION
// =====================================

const littleOrbsConfig = {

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

    window.firebaseInitError = "Firebase SDK is not loaded.";

    alert(window.firebaseInitError);

    throw new Error(window.firebaseInitError);

}

// =====================================
// INITIALIZE FIREBASE
// =====================================

try {

    // Initialize Firebase App

    if (!firebase.apps.length) {

        firebase.initializeApp(littleOrbsConfig);

    }

    console.log("Firebase App initialized.");

    // =====================================
    // FIREBASE AUTHENTICATION
    // =====================================

    window
