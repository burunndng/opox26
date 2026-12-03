import type { User } from 'firebase/auth';
import rawFirebaseConfig from '../firebase-applet-config.json';

const firebaseConfig = {
  ...rawFirebaseConfig,
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || rawFirebaseConfig.apiKey || '',
};

/**
 * ADR-5: Firebase is strictly opt-in and local SQLite stays the source of truth.
 * When `apiKey` is empty (the default local-first config), Firebase SDKs are
 * never imported or initialized — cutting ~400 KB from the initial bundle and
 * eliminating failed Firestore network pings on boot.
 */
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey.trim());

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirebaseRuntime {
  app: any;
  db: any;
  auth: any;
  googleProvider: any;
}

let runtimePromise: Promise<FirebaseRuntime | null> | null = null;

export async function getFirebaseRuntime(): Promise<FirebaseRuntime | null> {
  if (!isFirebaseConfigured) return null;
  if (!runtimePromise) {
    runtimePromise = (async () => {
      const [{ initializeApp }, { getAuth, GoogleAuthProvider }, { getFirestore }] =
        await Promise.all([
          import('firebase/app'),
          import('firebase/auth'),
          import('firebase/firestore'),
        ]);
      const app = initializeApp(firebaseConfig);
      const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
      const auth = getAuth(app);
      const googleProvider = new GoogleAuthProvider();
      return { app, db, auth, googleProvider };
    })();
  }
  return runtimePromise;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function validateFirestoreConnection(): Promise<boolean> {
  const rt = await getFirebaseRuntime();
  if (!rt) return false;
  try {
    const { doc, getDocFromServer } = await import('firebase/firestore');
    await getDocFromServer(doc(rt.db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      return false;
    }
    return true;
  }
}

export async function signInWithGoogle(): Promise<User> {
  const rt = await getFirebaseRuntime();
  if (!rt) {
    throw new Error(
      'Sincronización con Google no configurada en este entorno local (VITE_FIREBASE_API_KEY ausente).'
    );
  }
  const [{ signInWithPopup }, { doc, setDoc }] = await Promise.all([
    import('firebase/auth'),
    import('firebase/firestore'),
  ]);
  const result = await signInWithPopup(rt.auth, rt.googleProvider);
  const user = result.user;

  try {
    await setDoc(
      doc(rt.db, 'users', user.uid),
      {
        userId: user.uid,
        email: user.email || '',
        displayName: user.displayName || 'Opositor',
        photoURL: user.photoURL || '',
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (dbErr) {
    console.warn('Could not save user profile doc immediately:', dbErr);
  }
  return user;
}

export async function signOutUser(): Promise<void> {
  const rt = await getFirebaseRuntime();
  if (!rt) return;
  const { signOut: fbSignOut } = await import('firebase/auth');
  await fbSignOut(rt.auth);
}
