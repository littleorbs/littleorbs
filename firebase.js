
// =====================================
// LITTLEORBS FIREBASE CONNECTION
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

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Connect Firestore
const db = firebase.firestore();

// Connect Authentication
const auth = firebase.auth();

console.log("LittleOrbs Firebase Connected!");
console.log("LittleOrbs Authentication Connected!");
