import { createContext, useContext, useState, useEffect } from 'react';
import { initialServices, initialGallery, initialContacts, initialCompany, ADMIN_PASSWORD_DEFAULT } from '../data/initialData';

const DataContext = createContext(null);

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function DataProvider({ children }) {
  const [services, setServices]     = useState(() => load('am_services', initialServices));
  const [gallery, setGallery]       = useState(() => load('am_gallery', initialGallery));
  const [contacts, setContacts]     = useState(() => load('am_contacts', initialContacts));
  const [company, setCompany]       = useState(() => load('am_company', initialCompany));
  const [adminPass, setAdminPass]   = useState(() => load('am_pass', ADMIN_PASSWORD_DEFAULT));
  const [isAdmin, setIsAdmin]       = useState(() => sessionStorage.getItem('am_admin') === '1');

  useEffect(() => { save('am_services', services); }, [services]);
  useEffect(() => { save('am_gallery', gallery); }, [gallery]);
  useEffect(() => { save('am_contacts', contacts); }, [contacts]);
  useEffect(() => { save('am_company', company); }, [company]);
  useEffect(() => { save('am_pass', adminPass); }, [adminPass]);

  const login = (pw) => {
    if (pw === adminPass) { sessionStorage.setItem('am_admin', '1'); setIsAdmin(true); return true; }
    return false;
  };
  const logout = () => { sessionStorage.removeItem('am_admin'); setIsAdmin(false); };

  const addService    = (s) => setServices(p => [...p, { ...s, id: Date.now().toString() }]);
  const updateService = (id, d) => setServices(p => p.map(s => s.id === id ? { ...s, ...d } : s));
  const deleteService = (id) => setServices(p => p.filter(s => s.id !== id));

  const addPhoto    = (ph) => setGallery(p => [...p, { ...ph, id: Date.now().toString() }]);
  const updatePhoto = (id, d) => setGallery(p => p.map(ph => ph.id === id ? { ...ph, ...d } : ph));
  const deletePhoto = (id) => setGallery(p => p.filter(ph => ph.id !== id));

  return (
    <DataContext.Provider value={{
      services, gallery, contacts, company,
      isAdmin, login, logout,
      addService, updateService, deleteService,
      addPhoto, updatePhoto, deletePhoto,
      setContacts, setCompany,
      adminPass, setAdminPass,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
