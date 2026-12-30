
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

// =====================================
// INITIALIZE FIREBASE
// =====================================

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// =====================================
// FIRESTORE CONNECTION
// =====================================

const db = firebase.firestore();
window.db = db;

// =====================================
// AUTHENTICATION CONNECTION
// =====================================

const auth = firebase.auth();
window.auth = auth;

// =====================================
// CONNECTION STATUS
// =====================================

console.log("LittleOrbs Firebase Connected!");
console.log("LittleOrbs Authentication Connected!");
console.log("Firebase object:", typeof firebase);
console.log("Firebase Auth:", typeof window.auth);
alert("FIREBASE.JS LOADED!");

console.log("Firebase object:", typeof firebase);
console.log("Firebase Auth:", typeof window.auth);
