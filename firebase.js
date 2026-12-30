
// =====================================
// LITTLEORBS FIREBASE CONFIGURATION
// =====================================

const firebaseConfig = {
    apiKey: "AIzaSyD-FR3qtknBkneFW9SOXG1zfFwBJxBWniY",
    authDomain: "littleorbs-bf13d.firebaseapp.com",
    projectId: "littleorbs-bf13d",
    storageBucket: "littleorbs-bf13d.firebasestorage.app",
    messagingSenderId: "991572847756",
    appId: "1:991572847756:web:76f1cb73f7fa698aa39fa9",
    measurementId: "G-LYKHE90MY3"
};

// =====================================
// FIREBASE INITIALIZATION
// =====================================

try {

    // Initialize Firebase only once
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    // Firebase Authentication
    window.auth = firebase.auth();

    // Firebase Firestore
    window.db = firebase.firestore();

    // =====================================
    // CONNECTION TEST
    // =====================================

    console.log("LITTLEORBS FIREBASE CONNECTED");

    console.log(
        "PROJECT ID:",
        firebase.app().options.projectId
    );

    console.log(
        "AUTH DOMAIN:",
        firebase.app().options.authDomain
    );

    console.log(
        "AUTH STATUS:",
        typeof window.auth
    );

    console.log(
        "DATABASE STATUS:",
        typeof window.db
    );

} catch (error) {

    window.firebaseInitError = error.message;

    console.error(
        "FIREBASE INITIALIZATION ERROR:",
        error
    );

}
