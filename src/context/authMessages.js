export const VALID_ROLES = ["admin", "rescue", "public"];

// Why a signed-in user ended up without a role. Shown on the login page so a
// Firestore rules / data problem is not mistaken for a wrong password.
export const PROFILE_ERROR_MESSAGES = {
  "permission-denied":
    "You are signed in, but Firestore refused to read your profile (users/{uid}). Deploy the security rules in firestore.rules.",
  "profile-not-found":
    "You are signed in, but there is no profile for this account. An administrator needs to create users/{uid} with a role field.",
  "invalid-role":
    "Your profile has no valid role. The role field must be admin, rescue or public.",
  unknown:
    "You are signed in, but your profile could not be loaded. Please try again.",
};

// Firebase Auth error codes -> messages a person can act on. With email
// enumeration protection on (the default for new projects), a wrong email and
// a wrong password both come back as auth/invalid-credential.
export const AUTH_ERROR_MESSAGES = {
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/invalid-login-credentials": "Incorrect email or password.",
  "auth/wrong-password": "Incorrect email or password.",
  "auth/user-not-found": "No account exists with this email.",
  "auth/invalid-email": "That email address is not valid.",
  "auth/missing-password": "Please enter your password.",
  "auth/user-disabled": "This account has been disabled. Contact an administrator.",
  "auth/too-many-requests":
    "Too many failed attempts. Wait a few minutes or reset your password.",
  "auth/network-request-failed":
    "Network error. Check your connection and try again.",
  "auth/operation-not-allowed":
    "Email/password sign-in is not enabled in this Firebase project.",
};
