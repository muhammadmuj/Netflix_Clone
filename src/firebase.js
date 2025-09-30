// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut} from "firebase/auth";
import { getFirestore, 
         addDoc, 
         collection } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { toast } from "react-toastify";
const firebaseConfig = {
  apiKey: "AIzaSyCITp3ADpgeP_Ww5qlz0-LXKUS5bI0ZnOE",
  authDomain: "netflix-clone-5a19e.firebaseapp.com",
  projectId: "netflix-clone-5a19e",
  storageBucket: "netflix-clone-5a19e.firebasestorage.app",
  messagingSenderId: "887527094623",
  appId: "1:887527094623:web:980fb48662965a4e1bdeea"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email
        });
    
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}
const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth,email,password)
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}
const logout = () => {
    signOut(auth);
}
export {auth, db, signup, login, logout};