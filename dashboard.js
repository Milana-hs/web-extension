import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.2/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.17.2/firebase-auth.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.17.2/firebase-database.js";

const firebaseConfig = { /* Your Firebase Config */ };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

onAuthStateChanged(auth, (user) => {
  if (user) {
    const userId = user.uid;
    const contentRef = ref(database, `users/${userId}/savedContent`);

    onValue(contentRef, (snapshot) => {
      const contentList = document.getElementById("contentList");
      contentList.innerHTML = "";
      snapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val();
        const li = document.createElement("li");
        li.innerText = data.title;
        contentList.appendChild(li);
      });
    });
  } else {
    console.error("No user is logged in");
  }
});
