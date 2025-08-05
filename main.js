import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyBDgYjWmeSib3CX0e8FekTs21jn12wczTs",
  authDomain: "fir-project-b593c.firebaseapp.com",
  projectId: "fir-project-b593c",
  storageBucket: "fir-project-b593c.firebasestorage.app",
  messagingSenderId: "592071835870",
  appId: "1:592071835870:web:28397b433cb5023cfc024f"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

  const form = document.getElementById("sub");

window.onload = function () {
  getUsers();
    
  form.addEventListener("click", async (e) => {
    e.preventDefault();

    const img = document.getElementById("img-url").value;
    const name = document.getElementById("item-name").value;
    const desc = document.getElementById("item-desc").value;

    try {
      await addDoc(collection(db, "users"), {
        img,
        name,
        desc
      });
      alert("Data submitted successfully!");
    getUsers()
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  });



 
  

  const addBtn = document.querySelector(".add-item-btn");
  const popup = document.getElementById("popup");
  const closeBtn = document.querySelector(".close-btn");

  const logoutBtn = document.querySelector(".logout"); 
  logoutBtn.addEventListener("click", () => {
    location.href = './login.html';
  });

  addBtn.addEventListener("click", () => {
    popup.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    popup.classList.add("hidden");
  });
};



  async function getUsers() {
  const querySnapshot = await getDocs(collection(db, "users"));
  const userdata = document.getElementById("card-container");
userdata.innerHTML = "";
  querySnapshot.forEach((doc) => {
    const data = doc.data();
  
    userdata.innerHTML += `
     <div class="item-card">
  <img src="${data.img}" alt="Item Image" class="item-image" />
  <div class="item-details">
    <h3 class="item-name">${data.name}</h3>
    <p class="item-desc">${data.desc}</p>
  </div>
  <div class="card-buttons">
    <button onclick="editUser()" class="edit-btn">
  <i class="fas fa-edit"></i>
</button>
    <button onclick="deleteUser('${doc.id}')" class="delete-btn"><i class="fas fa-trash-alt"></i></button>
  </div>
</div>
    `;
   
  });
}
async function deleteUser(id) {
  try {
    await deleteDoc(doc(db, "users", id));
    alert("Item deleted!");
    getUsers(); 
  } catch (error) {
    console.error("Error deleting user:", error);
  }
}

window.deleteUser = deleteUser;

window.editUser = function () {
 
   const addBtn = document.querySelector(".add-item-btn");
  const popup = document.getElementById("popup");
  const closeBtn = document.querySelector(".close-btn");

  const logoutBtn = document.querySelector(".logout"); 
  logoutBtn.addEventListener("click", () => {
    location.href = './login.html';
  });

  addBtn.addEventListener("click", () => {
    popup.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    popup.classList.add("hidden");
  });
 
};
