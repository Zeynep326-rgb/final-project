
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyCpdEuGORXp13sNRZsJAUEvp2sqshNSq9o",
  authDomain: "weatherfashion-4c462.firebaseapp.com",
  projectId: "weatherfashion-4c462",
  storageBucket: "weatherfashion-4c462.firebasestorage.app",
  messagingSenderId: "826534534824",
  appId: "1:826534534824:web:c19bf2080fa825d50a2c9d",
  measurementId: "G-24RF9G7MCG"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();


const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const loginContainer = document.getElementById('login-container');
const userInfoDiv = document.getElementById('user-info');
const userNameSpan = document.getElementById('user-name');
const userPhotoImg = document.getElementById('user-photo');


function updateUI(user) {
    if (user) {
        
        loginContainer.style.display = 'none';
        userInfoDiv.style.display = 'flex';
        userNameSpan.innerText = user.displayName; 
        userPhotoImg.src = user.photoURL;          
    } else {
        loginContainer.style.display = 'block';
        userInfoDiv.style.display = 'none';
        userNameSpan.innerText = "";
        userPhotoImg.src = "";
    }
}


onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("Kullanıcı zaten giriş yapmış:", user.displayName);
        updateUI(user); 
    } else {
        console.log("Kullanıcı giriş yapmamış.");
        updateUI(null); 
    }
});


if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
        try {
            await signInWithPopup(auth, provider);
            
        } catch (error) {
            console.error("Giriş Hatası:", error.message);
            alert("Giriş yapılamadı!");
        }
    });
}


if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            await signOut(auth);
            console.log("Çıkış yapıldı.");
            alert("Çıkış yapıldı, görüşmek üzere!");
            
        } catch (error) {
            console.error("Çıkış Hatası:", error);
        }
    });
}