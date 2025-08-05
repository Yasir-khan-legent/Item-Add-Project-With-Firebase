
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
  const firebaseConfig = {
    apiKey: "AIzaSyBDgYjWmeSib3CX0e8FekTs21jn12wczTs",
    authDomain: "fir-project-b593c.firebaseapp.com",
    projectId: "fir-project-b593c",
    storageBucket: "fir-project-b593c.firebasestorage.app",
    messagingSenderId: "592071835870",
    appId: "1:592071835870:web:28397b433cb5023cfc024f"
  };

  const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.onload = function (){
  const loginBtn = document.getElementById("login-btn"); 
loginBtn.addEventListener("click", () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(userCredential => {
  location.href = './index.html'
    })
    .catch(error => {
      alert("Login Failed: " + error.message);
    });
});

}
