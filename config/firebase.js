// firebase.js
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccount.json"); // make sure the path is correct

// ✅ Only initialize if no app exists
const app = !admin.apps.length
  ? admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    })
  : admin.app(); // reuse existing app

const db = admin.firestore();

module.exports = { admin, db };
