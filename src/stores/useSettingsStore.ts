import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../i18n';

interface SettingsStore {
  language: 'es' | 'en';
  liveNotificationsEnabled: boolean;
  setLanguage: (lang: 'es' | 'en') => void;
  toggleLiveNotifications: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      language: 'es',
      liveNotificationsEnabled: true,

      setLanguage: (lang: 'es' | 'en') => {
        i18n.changeLanguage(lang);
        set({ language: lang });
      },

      toggleLiveNotifications: () => {
        set(state => ({ liveNotificationsEnabled: !state.liveNotificationsEnabled }));
      },
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
