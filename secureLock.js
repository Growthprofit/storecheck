import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import { getDatabase, ref, get, set } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-database.js";

// 🔐 SECURITY FIREBASE CONFIG (YOUR PRIVATE PROJECT)
const firebaseConfig = {
‎    apiKey: "AIzaSyDb6p3IYLLhYbKcU4g4w8CSpzbzCTNzr58",
‎    authDomain: "webstore-9c90a.firebaseapp.com",
‎    databaseURL: "https://webstore-9c90a-default-rtdb.firebaseio.com",
‎    projectId: "webstore-9c90a",
‎    storageBucket: "webstore-9c90a.firebasestorage.app",
‎    messagingSenderId: "132812400382",
‎    appId: "1:132812400382:web:2d2eb9cfd9c1c25d79e7af"
‎  };

// Initialize security Firebase
const app = initializeApp(firebaseConfig, "DomainLockApp");
const db = getDatabase(app);

// 🔐 Each customer unique ID
const CUSTOMER_ID = "cust001";

const domainRef = ref(db, "customers/" + CUSTOMER_ID + "/domain");

async function domainCheck() {
  const currentDomain = window.location.hostname;

  try {
    const snap = await get(domainRef);

    if (!snap.exists()) {
      // Save domain first time only
      await set(domainRef, currentDomain);
    } else {
      const saved = snap.val();

      if (saved !== currentDomain) {
        document.body.innerHTML = `
          <div style="padding:40px;text-align:center;color:red;font-size:22px;">
            <b>❌ UNAUTHORIZED DOMAIN</b><br><br>
            Allowed: ${saved}<br>
            Current: ${currentDomain}<br><br>
            Contact seller for activation.
          </div>
        `;
        return;
      }
    }
  } catch (e) {
    document.body.innerHTML = `<h2 style="text-align:center;color:red;">SECURITY CONNECTION ERROR</h2>`;
    return;
  }

  // ⬇ IMPORTANT: Tell index.html that security loaded successfully
  document.getElementById("securityBlock").setAttribute("loaded", "yes");
}

domainCheck();