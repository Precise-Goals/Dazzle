'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { ref, get, set } from 'firebase/database';
import { auth, rtdb, googleProvider } from '@/lib/firebase';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isOnboardingModalOpen, setOnboardingModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch user data from RTDB
        const userRef = ref(rtdb, `users/${currentUser.uid}`);
        const snapshot = await get(userRef);
        
        if (snapshot.exists()) {
          const data = snapshot.val();
          setUserData(data);
          if (!data.onboardingCompleted) {
            setOnboardingModalOpen(true);
          }
        } else {
          setUserData(null);
          // New user, onboarding definitely required
          setOnboardingModalOpen(true);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      setAuthModalOpen(false);
    } catch (error) {
      console.error("Error signing in with Google", error);
      throw error;
    }
  };

  const loginWithEmail = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setAuthModalOpen(false);
    } catch (error) {
      console.error("Error signing in with email", error);
      throw error;
    }
  };

  const signupWithEmail = async (email, password) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setAuthModalOpen(false);
    } catch (error) {
      console.error("Error signing up with email", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setOnboardingModalOpen(false);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  const saveOnboardingProfile = async (profileData) => {
    if (!user) return;
    try {
      const userRef = ref(rtdb, `users/${user.uid}`);
      const payload = {
        ...profileData,
        email: user.email,
        onboardingCompleted: true,
        createdAt: Date.now()
      };
      await set(userRef, payload);
      setUserData(payload);
      setOnboardingModalOpen(false);
    } catch (error) {
      console.error("Error saving onboarding profile", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      userData,
      loading,
      isAuthModalOpen,
      setAuthModalOpen,
      isOnboardingModalOpen,
      setOnboardingModalOpen,
      loginWithGoogle,
      loginWithEmail,
      signupWithEmail,
      logout,
      saveOnboardingProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
