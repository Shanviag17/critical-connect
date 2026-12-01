import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { VALID_ROLES } from "./authMessages";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [profileError, setProfileError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Incremented on every auth change so a slow profile read for a previous
    // user cannot overwrite the state of the user who is signed in now.
    let latestRequest = 0;
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      const requestId = ++latestRequest;
      const isStale = () => !active || requestId !== latestRequest;

      if (!firebaseUser) {
        setUser(null);
        setRole(null);
        setProfileError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setUser(firebaseUser);

      if (import.meta.env.DEV) {
        // onAuthStateChanged also fires for a session persisted from an
        // earlier login, so this can appear even when a new sign-in failed.
        console.log("AUTH STATE: signed in as", firebaseUser.uid);
      }

      let nextRole = null;
      let nextError = null;

      try {
        const userSnap = await getDoc(doc(db, "users", firebaseUser.uid));

        if (!userSnap.exists()) {
          nextError = "profile-not-found";
        } else {
          const fetchedRole = userSnap.data().role?.trim().toLowerCase();

          if (VALID_ROLES.includes(fetchedRole)) {
            nextRole = fetchedRole;
          } else {
            nextError = "invalid-role";
          }
        }
      } catch (err) {
        console.error("AUTH CONTEXT ERROR:", err.code, err.message);
        nextError =
          err.code === "permission-denied" ? "permission-denied" : "unknown";
      }

      if (isStale()) return;

      // The user stays signed in even without a role. ProtectedRoute keeps
      // them out of the dashboards and the login page explains why.
      setRole(nextRole);
      setProfileError(nextError);
      setLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        profileError,
        loading,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
