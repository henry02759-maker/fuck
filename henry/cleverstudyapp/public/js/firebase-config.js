// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAkB19csBAaecBrCjDFNMeiDP1Gi03w9sI",
    authDomain: "cleverstudy-2a429.firebaseapp.com",
    projectId: "cleverstudy-2a429",
    storageBucket: "cleverstudy-2a429.firebasestorage.app",
    messagingSenderId: "394119126648",
    appId: "1:394119126648:web:20155240e7acebe610578d"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

// Export for use in other files
window.auth = auth;
window.db = db;