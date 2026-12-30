```javascript
// =====================================
// LITTLEORBS FIREBASE CONNECTION
// =====================================

console.log("FIREBASE.JS EXECUTION STARTED");

// FIREBASE CONFIGURATION
const littleOrbsFirebaseConfig = {
    apiKey: "AIzaSyD-F3RqtknBkneFW9SOXG1zfFwBJxBWniY",
    authDomain: "littleorbs-bf13d.firebaseapp.com",
    projectId: "littleorbs-bf13d",
    storageBucket: "littleorbs-bf13d.firebasestorage.app",
    messagingSenderId: "991572847756",
    appId: "1:991572847756:web:76f1cb73f7fa698aa39fa9",
    measurementId: "G-LYKHE90MY3"
};

try {

    // INITIALIZE FIREBASE
    if (!firebase.apps.length) {
        firebase.initializeApp(littleOrbsFirebaseConfig);
    }

    console.log("Firebase App:", firebase.app().name);

    // FIRESTORE
    window.db = firebase.firestore();

    console.log("Firestore:", typeof window.db);

    // AUTHENTICATION
    window.auth = firebase.auth();

    console.log("Authentication:", typeof window.auth);

    console.log("LITTLEORBS FIREBASE INITIALIZED!");

} catch (error) {

    console.error("FIREBASE INITIALIZATION ERROR:", error);

    window.firebaseInitError = error.message;

}
```
