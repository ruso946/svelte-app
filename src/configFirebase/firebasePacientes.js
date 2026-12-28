  import { initializeApp } from 'firebase/app';
  import { getAuth } from "firebase/auth";
  import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
  import { getStorage } from 'firebase/storage';
  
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
  const storage = getStorage(app);
  export const auth = getAuth(app);
  export const db = getFirestore(app);

  if (
    import.meta.env.DEV &&
    import.meta.env.VITE_USE_FIREBASE_EMULATOR === "true"
  ) {
    const emulatorPort = Number(
      import.meta.env.VITE_FIRESTORE_EMULATOR_PORT ?? 8080
    );
    if (!Number.isInteger(emulatorPort) || emulatorPort < 1 || emulatorPort > 65535) {
      throw new Error("VITE_FIRESTORE_EMULATOR_PORT must be a valid TCP port.");
    }

    connectFirestoreEmulator(
      db,
      import.meta.env.VITE_FIRESTORE_EMULATOR_HOST ?? "127.0.0.1",
      emulatorPort
    );
  }


