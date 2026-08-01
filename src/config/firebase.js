import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA4vQYHuBy0ngNlb8wquJaoCgg0UfqEwLc",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "familyfirst-e2079.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "familyfirst-e2079",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "familyfirst-e2079.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "879553233203",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:879553233203:web:8f1e8fa3a8bd375edd7e46",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-7HT47DL4ZQ"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function addWebLeadToFirestore(leadData) {
  try {
    const leadsCol = collection(db, 'leads');
    const newDoc = {
      name: leadData.name || leadData.fullName || '',
      fullName: leadData.name || leadData.fullName || '',
      mobile: leadData.phone || leadData.mobile || '',
      phone: leadData.phone || leadData.mobile || '',
      email: leadData.email || '',
      serviceRequired: leadData.service || leadData.serviceRequired || 'Health Insurance Planning',
      stage: leadData.stage || 'OPEN',
      notes: leadData.notes || `Book Free Consultation: ${leadData.service || leadData.serviceRequired || 'Health Insurance Planning'}`,
      leadSource: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
      createdAt: serverTimestamp(),
      createdAtIso: new Date().toISOString()
    };
    const docRef = await addDoc(leadsCol, newDoc);
    console.log("Successfully added lead to Firebase Firestore with ID:", docRef.id);
    return docRef.id;
  } catch (err) {
    console.warn("Firestore lead saving notice (fallback local mode active):", err);
    return null;
  }
}

export async function getLeadsFromFirestore() {
  try {
    const leadsCol = collection(db, 'leads');
    const q = query(leadsCol, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const leads = [];
    querySnapshot.forEach((doc) => {
      leads.push({ id: doc.id, ...doc.data() });
    });
    return leads;
  } catch (err) {
    console.warn("Firestore getLeads notice:", err);
    return [];
  }
}

export function subscribeToFirestoreLeads(callback) {
  try {
    const leadsCol = collection(db, 'leads');
    const q = query(leadsCol, orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const leads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(leads);
    }, (error) => {
      console.warn("Firestore live listener notice:", error);
    });
  } catch (e) {
    console.warn("Firestore subscribe notice:", e);
    return () => {};
  }
}

// Expose globally on window for cross-app access in browser session
if (typeof window !== 'undefined') {
  window.fetchFirebaseLeads = getLeadsFromFirestore;
  window.subscribeToFirebaseLeads = subscribeToFirestoreLeads;
  window.addWebLeadToFirestore = addWebLeadToFirestore;
}

