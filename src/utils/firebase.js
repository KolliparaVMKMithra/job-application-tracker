import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  setDoc,
  getDoc
} from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Auth utilities
export const AuthUtils = {
  register: async (email, password, name) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Store user profile in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email,
        name,
        createdAt: new Date().toISOString(),
      });

      return { success: true, user: { uid: user.uid, email, name } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  login: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Fetch user profile
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();

      return { success: true, user: { uid: user.uid, email: userData.email, name: userData.name } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  logout: async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  getCurrentUser: () => {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const userData = userDoc.data();
          resolve({ uid: user.uid, email: userData.email, name: userData.name });
        } else {
          resolve(null);
        }
        unsubscribe();
      });
    });
  },

  isLoggedIn: () => {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        resolve(!!user);
        unsubscribe();
      });
    });
  },

  getCurrentUserId: () => {
    return auth.currentUser?.uid;
  },

  onAuthStateChange: (callback) => {
    return onAuthStateChanged(auth, callback);
  },
};

// Storage utilities
export const StorageService = {
  // Campus Applications
  getCampusApplications: async () => {
    const userId = auth.currentUser?.uid;
    if (!userId) return [];

    try {
      const q = query(collection(db, 'users', userId, 'campusApplications'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching campus applications:', error);
      return [];
    }
  },

  saveCampusApplication: async (application) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      if (application.id) {
        // Update existing
        const docRef = doc(db, 'users', userId, 'campusApplications', application.id);
        await updateDoc(docRef, application);
      } else {
        // Add new
        const docRef = await addDoc(collection(db, 'users', userId, 'campusApplications'), {
          ...application,
          createdAt: new Date().toISOString(),
        });
        return docRef.id;
      }
    } catch (error) {
      console.error('Error saving campus application:', error);
    }
  },

  deleteCampusApplication: async (applicationId) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      await deleteDoc(doc(db, 'users', userId, 'campusApplications', applicationId));
    } catch (error) {
      console.error('Error deleting campus application:', error);
    }
  },

  // Off-Campus Applications
  getOffCampusApplications: async () => {
    const userId = auth.currentUser?.uid;
    if (!userId) return [];

    try {
      const q = query(collection(db, 'users', userId, 'offCampusApplications'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching off-campus applications:', error);
      return [];
    }
  },

  saveOffCampusApplication: async (application) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      if (application.id) {
        const docRef = doc(db, 'users', userId, 'offCampusApplications', application.id);
        await updateDoc(docRef, application);
      } else {
        const docRef = await addDoc(collection(db, 'users', userId, 'offCampusApplications'), {
          ...application,
          createdAt: new Date().toISOString(),
        });
        return docRef.id;
      }
    } catch (error) {
      console.error('Error saving off-campus application:', error);
    }
  },

  deleteOffCampusApplication: async (applicationId) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      await deleteDoc(doc(db, 'users', userId, 'offCampusApplications', applicationId));
    } catch (error) {
      console.error('Error deleting off-campus application:', error);
    }
  },

  // Resources
  getResources: async () => {
    const userId = auth.currentUser?.uid;
    if (!userId) return null;

    try {
      const docRef = doc(db, 'users', userId, 'resources', 'all');
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        const defaultResources = {
          referralTemplates: [],
          resumeVersions: [],
          coverLetterTemplates: [],
          prepNotes: [],
          stickyNotes: [],
        };
        await setDoc(docRef, defaultResources);
        return defaultResources;
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
      return null;
    }
  },

  saveResources: async (resources) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      const docRef = doc(db, 'users', userId, 'resources', 'all');
      await setDoc(docRef, resources);
    } catch (error) {
      console.error('Error saving resources:', error);
    }
  },

  // Notifications
  getNotifications: async () => {
    const userId = auth.currentUser?.uid;
    if (!userId) return [];

    try {
      const q = query(collection(db, 'users', userId, 'notifications'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  },

  saveNotifications: async (notifications) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      const docRef = doc(db, 'users', userId, 'notifications', 'all');
      await setDoc(docRef, { items: notifications });
    } catch (error) {
      console.error('Error saving notifications:', error);
    }
  },

  // Settings
  getSettings: async () => {
    const userId = auth.currentUser?.uid;
    if (!userId) return null;

    try {
      const docRef = doc(db, 'users', userId, 'settings', 'preferences');
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        const defaultSettings = {
          darkMode: false,
          notificationsEnabled: true,
          pushNotificationsEnabled: false,
        };
        await setDoc(docRef, defaultSettings);
        return defaultSettings;
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      return null;
    }
  },

  saveSettings: async (settings) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    try {
      const docRef = doc(db, 'users', userId, 'settings', 'preferences');
      await setDoc(docRef, settings);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  },
};
