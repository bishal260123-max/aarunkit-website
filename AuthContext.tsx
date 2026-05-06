import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  adminRole: 'admin' | 'editor' | null;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, isAdmin: false, adminRole: null });

export const useAuth = () => useContext(AuthContext);

const ADMIN_EMAIL = 'bishal260123@gmail.com';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRole, setAdminRole] = useState<'admin' | 'editor' | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user && user.emailVerified) {
        if (user.email === ADMIN_EMAIL) {
          setIsAdmin(true);
          setAdminRole('admin');
          setLoading(false);
        } else {
          try {
            const { doc, getDoc } = await import('firebase/firestore');
            const { db } = await import('./firebase');
            const adminDoc = await getDoc(doc(db, 'adminEmails', user.email!));
            const exists = adminDoc.exists();
            setIsAdmin(exists);
            if (exists) {
              setAdminRole(adminDoc.data()?.role || 'editor');
            } else {
              setAdminRole(null);
            }
          } catch (err) {
            console.error('Error checking admin status:', err);
            setIsAdmin(false);
            setAdminRole(null);
          } finally {
            setLoading(false);
          }
        }
      } else {
        setIsAdmin(false);
        setAdminRole(null);
        setLoading(false);
      }
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, adminRole }}>
      {children}
    </AuthContext.Provider>
  );
};
