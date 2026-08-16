import { 
  DEFAULT_APP_SETTINGS, 
  INITIAL_INVOICES, 
  INITIAL_LEADS, 
  INITIAL_PORTFOLIO, 
  INITIAL_SERVICES 
} from '../data/initialData';
import { AppSettings, InvoiceItem, LeadConsultation, PortfolioItem, ServiceItem } from '../types';

const STORAGE_KEYS = {
  SERVICES: 'dokterweb_services_v1',
  PORTFOLIO: 'dokterweb_portfolio_v1',
  LEADS: 'dokterweb_leads_v1',
  INVOICES: 'dokterweb_invoices_v1',
  SETTINGS: 'dokterweb_settings_v1',
};

export function getStoredServices(): ServiceItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SERVICES);
    if (!raw) {
      saveStoredServices(INITIAL_SERVICES);
      return INITIAL_SERVICES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SERVICES;
  }
}

export function saveStoredServices(services: ServiceItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  } catch (e) {
    console.error('Failed to save services', e);
  }
}

export function getStoredPortfolio(): PortfolioItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
    if (!raw) {
      saveStoredPortfolio(INITIAL_PORTFOLIO);
      return INITIAL_PORTFOLIO;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_PORTFOLIO;
  }
}

export function saveStoredPortfolio(portfolio: PortfolioItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolio));
  } catch (e) {
    console.error('Failed to save portfolio', e);
  }
}

export function getStoredLeads(): LeadConsultation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LEADS);
    if (!raw) {
      saveStoredLeads(INITIAL_LEADS);
      return INITIAL_LEADS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_LEADS;
  }
}

export function saveStoredLeads(leads: LeadConsultation[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
  } catch (e) {
    console.error('Failed to save leads', e);
  }
}

export function getStoredInvoices(): InvoiceItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.INVOICES);
    if (!raw) {
      saveStoredInvoices(INITIAL_INVOICES);
      return INITIAL_INVOICES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_INVOICES;
  }
}

export function saveStoredInvoices(invoices: InvoiceItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
  } catch (e) {
    console.error('Failed to save invoices', e);
  }
}

export function getStoredSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) {
      saveStoredSettings(DEFAULT_APP_SETTINGS);
      return DEFAULT_APP_SETTINGS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_APP_SETTINGS;
  }
}

export function saveStoredSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
}

export function resetAllDataToDefault(): void {
  localStorage.removeItem(STORAGE_KEYS.SERVICES);
  localStorage.removeItem(STORAGE_KEYS.PORTFOLIO);
  localStorage.removeItem(STORAGE_KEYS.LEADS);
  localStorage.removeItem(STORAGE_KEYS.INVOICES);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
}
