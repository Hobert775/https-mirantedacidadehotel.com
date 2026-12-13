import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  ACCENT_PRESETS,
  DEFAULT_SITE_CONFIG,
  mergeSiteConfig,
  SITE_CONFIG_CHANNEL,
  SITE_CONFIG_STORAGE_KEY,
  type SiteConfig,
} from '@/lib/site-config';

export const HOTEL_NAME = 'Mirante da Cidade Hotel';
export const HOTEL_CITY = 'Lisbon';
export const SITE_URL = 'https://mirantedacidadehotel.com';

type Language = 'en' | 'pt';

type HotelContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  siteConfig: SiteConfig;
  updateSiteConfig: (updater: (current: SiteConfig) => SiteConfig) => void;
  replaceSiteConfig: (next: SiteConfig) => void;
  resetSiteConfig: () => void;
};

const HotelContext = createContext<HotelContextValue>({
  language: 'en',
  setLanguage: () => {},
  siteConfig: DEFAULT_SITE_CONFIG,
  updateSiteConfig: () => {},
  replaceSiteConfig: () => {},
  resetSiteConfig: () => {},
});

function readStoredConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = window.localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    return mergeSiteConfig(JSON.parse(raw));
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function applyThemeVars(config: SiteConfig) {
  if (typeof document === 'undefined') return;
  const preset = ACCENT_PRESETS[config.theme.accentPreset];
  const root = document.documentElement.style;
  root.setProperty('--accent', preset.accent);
  root.setProperty('--primary', preset.primary);
  root.setProperty('--brass', preset.brass);
}

export function HotelProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const stored = readStoredConfig();
    setSiteConfig(stored);
    applyThemeVars(stored);

    function onStorage(event: StorageEvent) {
      if (event.key !== SITE_CONFIG_STORAGE_KEY) return;
      const next = readStoredConfig();
      setSiteConfig(next);
      applyThemeVars(next);
    }

    window.addEventListener('storage', onStorage);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(SITE_CONFIG_CHANNEL);
      channel.onmessage = (event: MessageEvent) => {
        const next = mergeSiteConfig(event.data);
        setSiteConfig(next);
        applyThemeVars(next);
      };
    }

    return () => {
      window.removeEventListener('storage', onStorage);
      channel?.close();
    };
  }, []);

  const persistAndBroadcast = useCallback((next: SiteConfig) => {
    applyThemeVars(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors in private browsing.
      }
      if (typeof BroadcastChannel !== 'undefined') {
        const channel = new BroadcastChannel(SITE_CONFIG_CHANNEL);
        channel.postMessage(next);
        channel.close();
      }
    }
  }, []);

  const updateSiteConfig = useCallback(
    (updater: (current: SiteConfig) => SiteConfig) => {
      setSiteConfig((current) => {
        const next = updater(current);
        persistAndBroadcast(next);
        return next;
      });
    },
    [persistAndBroadcast],
  );

  const replaceSiteConfig = useCallback(
    (next: SiteConfig) => {
      const normalized = mergeSiteConfig(next);
      setSiteConfig(normalized);
      persistAndBroadcast(normalized);
    },
    [persistAndBroadcast],
  );

  const resetSiteConfig = useCallback(() => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
    persistAndBroadcast(DEFAULT_SITE_CONFIG);
  }, [persistAndBroadcast]);

  return (
    <HotelContext.Provider
      value={{
        language,
        setLanguage,
        siteConfig,
        updateSiteConfig,
        replaceSiteConfig,
        resetSiteConfig,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const {
    language,
    setLanguage,
    siteConfig,
    updateSiteConfig,
    replaceSiteConfig,
    resetSiteConfig,
  } = useContext(HotelContext);
  return {
    language,
    setLanguage,
    siteConfig,
    updateSiteConfig,
    replaceSiteConfig,
    resetSiteConfig,
    t: (en: string, pt: string) => (language === 'en' ? en : pt),
  };
}
