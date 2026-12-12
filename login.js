import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.17.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "web-extension-73948.firebaseapp.com",
  databaseURL: "https://web-extension-73948-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "web-extension-73948",
  storageBucket: "web-extension-73948.firebasestorage.app",
  messagingSenderId: "1037719927941",
  appId: "1:1037719927941:web:580c67ead9d44c22363dec",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.getElementById("login").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log("Logged in:", userCredential.user);
      window.location.href = "dashboard.html"; // Redirect to dashboard
    })
    .catch((error) => {
      document.getElementById("message").innerText = error.message;
    });
});

document.getElementById("signup").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log("Signed up:", userCredential.user);
      document.getElementById("message").innerText = "Account created! Please log in.";
    })
    .catch((error) => {
      document.getElementById("message").innerText = error.message;
    });
});
