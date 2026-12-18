// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-analytics.js";
import { getAuth, getRedirectResult, GoogleAuthProvider, signInWithRedirect, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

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
const redirectPage = "hjem.html"


/* getRedirectResult(auth)
.then((result) => {
    // This gives you a Google Access Token. You can use it to access Google APIs.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;

    // The signed-in user info.
    const user = result.user;
    // IdP data available using getAdditionalUserInfo(result)
    // ...
    console.log("Innlogging vellykket via omdirigering:", user);
    window.location.href = redirectPage;
}).catch((error) => {
    console.log(error.message)
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    // const email = error.customData.email;
    // The AuthCredential type that was used.
    // const credential = GoogleAuthProvider.credentialFromError(error);
    // ...
}); */

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("Brukeren er logget inn:", user);
        window.location.href = redirectPage;
    } else {
        console.log("Ingen bruker logget inn for øyeblikket.");
    }
});

document.getElementById("logg_inn_knapp").addEventListener("click", () => {
    signInWithRedirect(auth, provider);
});