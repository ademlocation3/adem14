import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import type { MemberSpecialty, UserProfile } from '../types';

export const MEMBER_SPECIALTIES: MemberSpecialty[] = [
  'باحث في الصوتيات',
  'مسجّل ميداني',
  'مربي حسون',
  'هاوٍ ومستمع',
];

export interface AccountProfileInput {
  displayName: string;
  wilaya: string;
  specialty: MemberSpecialty;
  association?: string;
  breederRingCode?: string;
  bio?: string;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfile | null;
  privateEmail: string | null;
  isLoadingProfile: boolean;
  needsProfileSetup: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<boolean>;
  signOutAccount: () => Promise<void>;
  createMemberAccount: (input: AccountProfileInput) => Promise<void>;
  updateMemberAccount: (input: AccountProfileInput) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeProfilePayload(input: AccountProfileInput) {
  const displayName = input.displayName.trim().slice(0, 80);
  const wilaya = input.wilaya.trim().slice(0, 60);
  const specialty = MEMBER_SPECIALTIES.includes(input.specialty)
    ? input.specialty
    : 'هاوٍ ومستمع';
  const association = (input.association || '').trim().slice(0, 100);
  const breederRingCode = (input.breederRingCode || '').trim().slice(0, 40);
  const bio = (input.bio || '').trim().slice(0, 400);

  if (displayName.length < 2) {
    throw new Error('يجب أن يتكون الاسم المعتمد من حرفين على الأقل (حد أقصى 80 حرفاً).');
  }
  if (wilaya.length < 2) {
    throw new Error('يرجى تحديد الولاية أو المنطقة.');
  }

  return {
    displayName,
    wilaya,
    specialty,
    association,
    breederRingCode,
    bio,
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [privateEmail, setPrivateEmail] = useState<string | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [needsProfileSetup, setNeedsProfileSetup] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadUserProfile = useCallback(async (firebaseUser: User) => {
    setIsLoadingProfile(true);
    setAuthError(null);
    const profilePath = `users/${firebaseUser.uid}`;
    const privatePath = `users/${firebaseUser.uid}/private/info`;

    try {
      const snap = await getDoc(doc(db, 'users', firebaseUser.uid));
      if (snap.exists()) {
        setProfile(snap.data() as UserProfile);
        setNeedsProfileSetup(false);

        try {
          const privSnap = await getDoc(
            doc(db, 'users', firebaseUser.uid, 'private', 'info')
          );
          if (privSnap.exists()) {
            const pdata = privSnap.data() as { email?: string };
            setPrivateEmail(pdata.email || firebaseUser.email || null);
          } else {
            setPrivateEmail(firebaseUser.email || null);
          }
        } catch (privErr) {
          handleFirestoreError(privErr, OperationType.GET, privatePath);
        }
      } else {
        setProfile(null);
        setPrivateEmail(firebaseUser.email || null);
        setNeedsProfileSetup(true);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, profilePath);
    } finally {
      setIsLoadingProfile(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        void loadUserProfile(firebaseUser).catch((err) => {
          setAuthError(
            err instanceof Error
              ? 'تعذر تحميل بيانات الحساب من قاعدة البيانات.'
              : 'تعذر تحميل الحساب.'
          );
          setIsLoadingProfile(false);
        });
      } else {
        setProfile(null);
        setPrivateEmail(null);
        setNeedsProfileSetup(false);
        setIsLoadingProfile(false);
      }
    });
    return unsubscribe;
  }, [loadUserProfile]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('تم إغلاق نافذة المصادقة قبل إتمام تسجيل الدخول.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'تم حظر النافذة المنبثقة من المتصفح. يرجى السماح بالنوافذ المنبثقة لهذا الموقع.'
        );
      } else {
        setAuthError('تعذر إتمام المصادقة عبر Google. يرجى المحاولة مرة أخرى.');
      }
      return false;
    }
  }, []);

  const signOutAccount = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const createMemberAccount = useCallback(
    async (input: AccountProfileInput) => {
      if (!user) {
        throw new Error('يرجى المصادقة أولاً لإنشاء الحساب.');
      }
      const clean = sanitizeProfilePayload(input);
      const email = (user.email || '').trim().slice(0, 160);
      if (!email) {
        throw new Error('لم يتم توفير بريد إلكتروني موثق من مزود المصادقة.');
      }

      const publicDocData = {
        uid: user.uid,
        displayName: clean.displayName,
        wilaya: clean.wilaya,
        specialty: clean.specialty,
        ...(clean.association ? { association: clean.association } : {}),
        ...(clean.breederRingCode
          ? { breederRingCode: clean.breederRingCode }
          : {}),
        ...(clean.bio ? { bio: clean.bio } : {}),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const privateDocData = {
        uid: user.uid,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const profilePath = `users/${user.uid}`;
      try {
        const batch = writeBatch(db);
        batch.set(doc(db, 'users', user.uid), publicDocData);
        batch.set(doc(db, 'users', user.uid, 'private', 'info'), privateDocData);
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, profilePath);
      }

      setProfile({
        uid: user.uid,
        displayName: clean.displayName,
        wilaya: clean.wilaya,
        specialty: clean.specialty,
        association: clean.association || undefined,
        breederRingCode: clean.breederRingCode || undefined,
        bio: clean.bio || undefined,
      });
      setPrivateEmail(email);
      setNeedsProfileSetup(false);
    },
    [user]
  );

  const updateMemberAccount = useCallback(
    async (input: AccountProfileInput) => {
      if (!user || !profile) {
        throw new Error('لا يوجد حساب نشط لتحديثه.');
      }
      const clean = sanitizeProfilePayload(input);
      const profilePath = `users/${user.uid}`;

      const updatePayload: Record<string, unknown> = {
        displayName: clean.displayName,
        wilaya: clean.wilaya,
        specialty: clean.specialty,
        association: clean.association,
        breederRingCode: clean.breederRingCode,
        bio: clean.bio,
        updatedAt: serverTimestamp(),
      };

      try {
        await updateDoc(doc(db, 'users', user.uid), updatePayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, profilePath);
      }

      setProfile({
        ...profile,
        displayName: clean.displayName,
        wilaya: clean.wilaya,
        specialty: clean.specialty,
        association: clean.association,
        breederRingCode: clean.breederRingCode,
        bio: clean.bio,
      });
    },
    [user, profile]
  );

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        privateEmail,
        isLoadingProfile,
        needsProfileSetup,
        authError,
        clearAuthError: () => setAuthError(null),
        signInWithGoogle,
        signOutAccount,
        createMemberAccount,
        updateMemberAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
