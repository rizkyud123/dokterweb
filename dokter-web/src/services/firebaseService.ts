import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot, 
  getDocs, 
  writeBatch,
  Unsubscribe
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { 
  AppSettings, 
  InvoiceItem, 
  LeadConsultation, 
  PortfolioItem, 
  ServiceItem 
} from '../types';
import { 
  DEFAULT_APP_SETTINGS, 
  INITIAL_INVOICES, 
  INITIAL_LEADS, 
  INITIAL_PORTFOLIO, 
  INITIAL_SERVICES 
} from '../data/initialData';

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Non-default database instance with custom firestoreDatabaseId
export const db = firebaseConfig.firestoreDatabaseId 
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

// Firestore Collection Names
export const COLLECTIONS = {
  SERVICES: 'services',
  PORTFOLIO: 'portfolio',
  LEADS: 'leads',
  INVOICES: 'invoices',
  SETTINGS: 'settings',
};

const SETTINGS_DOC_ID = 'main_config';

/**
 * Remove undefined values to prevent Firestore serialization errors
 */
function sanitizeData<T extends Record<string, any>>(obj: T): T {
  const cleaned: any = {};
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (val !== undefined) {
      if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
        cleaned[key] = sanitizeData(val);
      } else {
        cleaned[key] = val;
      }
    }
  }
  return cleaned;
}

/**
 * Initialize Firestore data if collections are currently empty.
 * Ensures the initial data exists in cloud for mirror synchronization across all devices.
 */
export async function ensureInitialCloudData(): Promise<void> {
  try {
    const servicesSnap = await getDocs(collection(db, COLLECTIONS.SERVICES));
    if (servicesSnap.empty) {
      console.log('Seeding initial dataset to Firestore server...');
      const batch = writeBatch(db);
      for (const item of INITIAL_SERVICES) {
        batch.set(doc(db, COLLECTIONS.SERVICES, item.id), sanitizeData(item));
      }
      for (const item of INITIAL_PORTFOLIO) {
        batch.set(doc(db, COLLECTIONS.PORTFOLIO, item.id), sanitizeData(item));
      }
      for (const item of INITIAL_LEADS) {
        batch.set(doc(db, COLLECTIONS.LEADS, item.id), sanitizeData(item));
      }
      for (const item of INITIAL_INVOICES) {
        batch.set(doc(db, COLLECTIONS.INVOICES, item.id), sanitizeData(item));
      }
      batch.set(doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID), sanitizeData(DEFAULT_APP_SETTINGS));
      await batch.commit();
      console.log('Initial cloud data seeded successfully!');
    }
  } catch (error) {
    console.error('Error checking/seeding initial cloud data:', error);
  }
}

/**
 * Real-time listener for Services
 */
export function subscribeToServices(callback: (items: ServiceItem[]) => void): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.SERVICES);
  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      callback(INITIAL_SERVICES);
      return;
    }
    const items: ServiceItem[] = [];
    snapshot.forEach((docSnap) => {
      items.push(docSnap.data() as ServiceItem);
    });
    callback(items);
  }, (error) => {
    console.error('Error in services real-time listener:', error);
  });
}

/**
 * Real-time listener for Portfolio
 */
export function subscribeToPortfolio(callback: (items: PortfolioItem[]) => void): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.PORTFOLIO);
  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      callback(INITIAL_PORTFOLIO);
      return;
    }
    const items: PortfolioItem[] = [];
    snapshot.forEach((docSnap) => {
      items.push(docSnap.data() as PortfolioItem);
    });
    callback(items);
  }, (error) => {
    console.error('Error in portfolio real-time listener:', error);
  });
}

/**
 * Real-time listener for Leads
 */
export function subscribeToLeads(callback: (items: LeadConsultation[]) => void): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.LEADS);
  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      callback(INITIAL_LEADS);
      return;
    }
    const items: LeadConsultation[] = [];
    snapshot.forEach((docSnap) => {
      items.push(docSnap.data() as LeadConsultation);
    });
    items.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    callback(items);
  }, (error) => {
    console.error('Error in leads real-time listener:', error);
  });
}

/**
 * Real-time listener for Invoices
 */
export function subscribeToInvoices(callback: (items: InvoiceItem[]) => void): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.INVOICES);
  return onSnapshot(colRef, (snapshot) => {
    if (snapshot.empty) {
      callback(INITIAL_INVOICES);
      return;
    }
    const items: InvoiceItem[] = [];
    snapshot.forEach((docSnap) => {
      items.push(docSnap.data() as InvoiceItem);
    });
    items.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    callback(items);
  }, (error) => {
    console.error('Error in invoices real-time listener:', error);
  });
}

/**
 * Real-time listener for Settings
 */
export function subscribeToSettings(callback: (settings: AppSettings) => void): Unsubscribe {
  const docRef = doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID);
  return onSnapshot(docRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data() as AppSettings);
    } else {
      callback(DEFAULT_APP_SETTINGS);
    }
  }, (error) => {
    console.error('Error in settings real-time listener:', error);
  });
}

// ----------------- CRUD CLOUD MIRROR ACTIONS ----------------- //

export async function cloudSaveService(service: ServiceItem): Promise<void> {
  const docRef = doc(db, COLLECTIONS.SERVICES, service.id);
  await setDoc(docRef, sanitizeData(service), { merge: true });
}

export async function cloudDeleteService(serviceId: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.SERVICES, serviceId);
  await deleteDoc(docRef);
}

export async function cloudSaveAllServices(services: ServiceItem[]): Promise<void> {
  const batch = writeBatch(db);
  // Remove existing
  const snap = await getDocs(collection(db, COLLECTIONS.SERVICES));
  snap.forEach(d => {
    if (!services.some(s => s.id === d.id)) {
      batch.delete(d.ref);
    }
  });
  for (const s of services) {
    batch.set(doc(db, COLLECTIONS.SERVICES, s.id), sanitizeData(s));
  }
  await batch.commit();
}

export async function cloudSavePortfolioItem(item: PortfolioItem): Promise<void> {
  const docRef = doc(db, COLLECTIONS.PORTFOLIO, item.id);
  await setDoc(docRef, sanitizeData(item), { merge: true });
}

export async function cloudDeletePortfolioItem(itemId: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.PORTFOLIO, itemId);
  await deleteDoc(docRef);
}

export async function cloudSaveAllPortfolio(items: PortfolioItem[]): Promise<void> {
  const batch = writeBatch(db);
  const snap = await getDocs(collection(db, COLLECTIONS.PORTFOLIO));
  snap.forEach(d => {
    if (!items.some(p => p.id === d.id)) {
      batch.delete(d.ref);
    }
  });
  for (const item of items) {
    batch.set(doc(db, COLLECTIONS.PORTFOLIO, item.id), sanitizeData(item));
  }
  await batch.commit();
}

export async function cloudSaveLead(lead: LeadConsultation): Promise<void> {
  const docRef = doc(db, COLLECTIONS.LEADS, lead.id);
  await setDoc(docRef, sanitizeData(lead), { merge: true });
}

export async function cloudDeleteLead(leadId: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.LEADS, leadId);
  await deleteDoc(docRef);
}

export async function cloudSaveAllLeads(leads: LeadConsultation[]): Promise<void> {
  const batch = writeBatch(db);
  const snap = await getDocs(collection(db, COLLECTIONS.LEADS));
  snap.forEach(d => {
    if (!leads.some(l => l.id === d.id)) {
      batch.delete(d.ref);
    }
  });
  for (const l of leads) {
    batch.set(doc(db, COLLECTIONS.LEADS, l.id), sanitizeData(l));
  }
  await batch.commit();
}

export async function cloudSaveInvoice(invoice: InvoiceItem): Promise<void> {
  const docRef = doc(db, COLLECTIONS.INVOICES, invoice.id);
  await setDoc(docRef, sanitizeData(invoice), { merge: true });
}

export async function cloudDeleteInvoice(invoiceId: string): Promise<void> {
  const docRef = doc(db, COLLECTIONS.INVOICES, invoiceId);
  await deleteDoc(docRef);
}

export async function cloudSaveAllInvoices(invoices: InvoiceItem[]): Promise<void> {
  const batch = writeBatch(db);
  const snap = await getDocs(collection(db, COLLECTIONS.INVOICES));
  snap.forEach(d => {
    if (!invoices.some(inv => inv.id === d.id)) {
      batch.delete(d.ref);
    }
  });
  for (const inv of invoices) {
    batch.set(doc(db, COLLECTIONS.INVOICES, inv.id), sanitizeData(inv));
  }
  await batch.commit();
}

export async function cloudSaveSettings(settings: AppSettings): Promise<void> {
  const docRef = doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID);
  await setDoc(docRef, sanitizeData(settings), { merge: true });
}

export async function cloudResetAllToDefault(): Promise<void> {
  const batch = writeBatch(db);
  
  // Wipe existing
  const servicesSnap = await getDocs(collection(db, COLLECTIONS.SERVICES));
  servicesSnap.forEach(d => batch.delete(d.ref));
  
  const portfolioSnap = await getDocs(collection(db, COLLECTIONS.PORTFOLIO));
  portfolioSnap.forEach(d => batch.delete(d.ref));
  
  const leadsSnap = await getDocs(collection(db, COLLECTIONS.LEADS));
  leadsSnap.forEach(d => batch.delete(d.ref));
  
  const invoicesSnap = await getDocs(collection(db, COLLECTIONS.INVOICES));
  invoicesSnap.forEach(d => batch.delete(d.ref));

  // Write default dataset
  for (const item of INITIAL_SERVICES) {
    batch.set(doc(db, COLLECTIONS.SERVICES, item.id), sanitizeData(item));
  }
  for (const item of INITIAL_PORTFOLIO) {
    batch.set(doc(db, COLLECTIONS.PORTFOLIO, item.id), sanitizeData(item));
  }
  for (const item of INITIAL_LEADS) {
    batch.set(doc(db, COLLECTIONS.LEADS, item.id), sanitizeData(item));
  }
  for (const item of INITIAL_INVOICES) {
    batch.set(doc(db, COLLECTIONS.INVOICES, item.id), sanitizeData(item));
  }
  batch.set(doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID), sanitizeData(DEFAULT_APP_SETTINGS));

  await batch.commit();
}
