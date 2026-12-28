import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getFirestore, collection, addDoc, query, orderBy, limit, getDocs, serverTimestamp } from
    "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBVI6S213PwGRO_3ygSx_DUECWOh1jxLvA",
    authDomain: "minigame-45d62.firebaseapp.com",
    projectId: "minigame-45d62",
    storageBucket: "minigame-45d62.appspot.com",
    messagingSenderId: "64406979719",
    appId: "1:64406979719:web:793035d1f087e1fae56422"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const Firebase = {
    db,
    collection,
    addDoc,
    query,
    orderBy,
    limit,
    getDocs,
    serverTimestamp
};