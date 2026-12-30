
try {
    const config = {
        apiKey: "AIzaSyD-F3RqtknBkneFW9SOXG1zfFwBJxBWniY",
        authDomain: "littleorbs-bf13d.firebaseapp.com",
        projectId: "littleorbs-bf13d",
        storageBucket: "littleorbs-bf13d.firebasestorage.app",
        messagingSenderId: "991572847756",
        appId: "1:991572847756:web:76f1cb73f7fa698aa39fa9",
        measurementId: "G-LYKHE90MY3"
    };

    if (!firebase.apps.length) {
        firebase.initializeApp(config);
    }

    window.auth = firebase.auth();
    window.db = firebase.firestore();

    console.log("FIREBASE CONNECTED");
    console.log("AUTH:", window.auth);
    console.log("DATABASE:", window.db);

} catch (error) {
    window.firebaseInitError = error.message;
    console.error("FIREBASE ERROR:", error);
}
