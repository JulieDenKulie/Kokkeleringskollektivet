import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-analytics.js";
import { getAuth, getRedirectResult, GoogleAuthProvider, signInWithRedirect, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore, doc, setDoc, addDoc, collection } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration    
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAhvH6bSl3Zyiy48c7XR0JJ4ge9eB-gjVQ",
    authDomain: "kokkeleringskollektivet.firebaseapp.com",
    projectId: "kokkeleringskollektivet",
    storageBucket: "kokkeleringskollektivet.firebasestorage.app",
    messagingSenderId: "439318953539",
    appId: "1:439318953539:web:e13e4576ed888c687c9ef6",
    measurementId: "G-LG7DSPYTYR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore();

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("Brukeren er logget inn:", user);
        let visningsnavn = user.displayName;
        if (visningsnavn) {
            let fornavn = visningsnavn.split(" ")[0];
            let velkommentekst = document.getElementById("velkommen-tekst");
            velkommentekst.innerHTML = 'Velkommen tilbake, ' + fornavn + "!";
        };
    } else {
        console.log("Ingen bruker logget inn for øyeblikket.");
    };
});