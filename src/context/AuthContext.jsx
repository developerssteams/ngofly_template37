import { createContext, useContext, useMemo, useState } from 'react';

/**
 * Donor sign-in state for the whole site.
 *
 * This is a front-end demo: the code is not really sent or checked, and the donor is only
 * remembered in this browser (localStorage). For a live site, replace sendCode() and verifyCode()
 * with calls to your own API.
 */
const STORAGE_KEY = 'ngo_donor';
const AuthContext = createContext(null);

function readDonor() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch (error) {
    return null;
  }
}

function writeDonor(donor) {
  try {
    if (donor) localStorage.setItem(STORAGE_KEY, JSON.stringify(donor));
    else localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* storage is not available: the donor stays signed in for this visit only */
  }
}

/** "priya.sharma@gmail.com" -> "Priya sharma"; a phone number -> "Donor" */
function nameFromContact(contact) {
  if (contact.indexOf('@') < 1) return 'Donor';
  const local = contact.split('@')[0].replace(/[^a-zA-Z]+/g, ' ').trim();
  return local ? local.charAt(0).toUpperCase() + local.slice(1).toLowerCase() : 'Donor';
}

export function AuthProvider({ children }) {
  const [donor, setDonor] = useState(readDonor);
  const [pendingContact, setPendingContact] = useState('');

  const value = useMemo(() => {
    const user = donor ? { ...donor, initial: donor.name.charAt(0).toUpperCase() } : null;

    return {
      user,
      pendingContact,
      /** Step 1: remember where the code "was sent". */
      sendCode(contact) {
        setPendingContact(contact);
      },
      /** Step 2: any 6 digits are accepted until a real check is added. */
      verifyCode() {
        const next = { name: nameFromContact(pendingContact), contact: pendingContact };
        writeDonor(next);
        setDonor(next);
        setPendingContact('');
      },
      changeContact() {
        setPendingContact('');
      },
      logout() {
        writeDonor(null);
        setDonor(null);
      },
    };
  }, [donor, pendingContact]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
