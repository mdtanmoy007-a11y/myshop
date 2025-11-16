// Replace the firebaseConfig object with your project's credentials.
// You can find these in Firebase Console -> Project settings -> General -> Your apps -> SDK setup
// Example:
/*
const firebaseConfig = {
  apiKey: "AIza....",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:123:web:abcd"
};
*/
const firebaseConfig = {
  // ADD YOUR CONFIG HERE
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();
