
// =====================================
// LITTLEORBS FIREBASE CONNECTION
// =====================================

const firebaseConfig = {
    apiKey: "AIzaSyD-F3RqtknBkneFW9SOXG1zfFwBJxBWniY",
    authDomain: "littleorbs-bf13d.firebaseapp.com",
    projectId: "littleorbs-bf13d",
    storageBucket: "littleorbs-bf13d.firebasestorage.app",
    messagingSenderId: "991572847756",
    appId: "1:991572847756:web:76f1cb73f7fa698aa39fa9",
    measurementId: "G-LYKHE90MY3"
};

// INITIALIZE FIREBASE
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// FIRESTORE CONNECTION
window.db = firebase.firestore();

// AUTHENTICATION CONNECTION
window.auth = firebase.auth();

// GLOBAL REFERENCES
const db = window.db;
const auth = window.auth;

console.log("LittleOrbs Firebase Connected!");
console.log("LittleOrbs Authentication Connected!");
