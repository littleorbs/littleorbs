```javascript
// =====================================
// LITTLEORBS FIREBASE CONNECTION
// =====================================

// FIREBASE CONFIGURATION
const firebaseConfig = {
    apiKey: "AIzaSyD-F3RqtknBkneFW9SOXG1zfFwBJxBWniY",
    authDomain: "littleorbs-bf13d.firebaseapp.com",
    projectId: "littleorbs-bf13d",
    storageBucket: "littleorbs-bf13d.firebasestorage.app",
    messagingSenderId: "991572847756",
    appId: "1:991572847756:web:76f1cb73f7fa698aa39fa9",
    measurementId: "G-LYKHE90MY3"
};

// CHECK FIREBASE SDK
if (typeof firebase === "undefined") {
    console.error("Firebase SDK not loaded!");
    throw new Error("Firebase SDK is missing.");
}

// INITIALIZE FIREBASE
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// FIRESTORE
window.db = firebase.firestore();

// AUTHENTICATION
window.auth = firebase.auth();

console.log("LittleOrbs Firebase Connected!");
console.log("Firebase Auth:", typeof window.auth);
```

**ඊළඟට කරන්න:**

1. `firebase.js` Save කරලා Commit කරන්න.
2. `login.html` එකේ මේ line එක:

```html
<script src="./firebase.js?v=12"></script>
```

මේ විදිහට වෙනස් කරන්න:

```html
<script src="./firebase.js?v=13"></script>
```

3. Login page එකේ `Ctrl + F5` කරන්න.

ඊට පස්සේ `AUTH STATUS: ?` කියලා එන ප්‍රතිඵලය මට එවන්න.
