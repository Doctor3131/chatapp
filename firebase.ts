import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  CollectionReference,
  DocumentData,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDP08E6KR32wn5nFR7QiE_4JxwrK_2hz3s',
  authDomain: 'chatapp-d3f9c.firebaseapp.com',
  projectId: 'chatapp-d3f9c',
  storageBucket: 'chatapp-d3f9c.firebasestorage.app',
  messagingSenderId: '795032121174',
  appId: '1:795032121174:web:2346b5d3d9cb91d61130f7',
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export const messageCollection = collection(
  db,
  'messages',
) as CollectionReference<DocumentData>;

export {
  auth,
  db,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  signInAnonymously,
  onAuthStateChanged,
};
