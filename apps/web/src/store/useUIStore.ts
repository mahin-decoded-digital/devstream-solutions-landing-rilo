import { create } from 'zustand';

export interface UIState {
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  
  formStatus: 'idle' | 'submitting' | 'success' | 'error';
  setFormStatus: (status: 'idle' | 'submitting' | 'success' | 'error') => void;
  
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  
  formStatus: 'idle',
  setFormStatus: (status) => set({ formStatus: status }),
  
  activeSection: 'home',
  setActiveSection: (section) => set({ activeSection: section }),
}));