import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export const HOTEL_NAME = 'Mirante da Cidade Hotel';
export const HOTEL_CITY = 'Lisbon';

type Language = 'en' | 'pt';
const HotelContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: 'en', setLanguage: () => {} });

export function HotelProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return <HotelContext.Provider value={{ language, setLanguage }}>{children}</HotelContext.Provider>;
}

export function useHotel() {
  const { language, setLanguage } = useContext(HotelContext);
  return { language, setLanguage, t: (en: string, pt: string) => language === 'en' ? en : pt };
}
export const SITE_URL = 'https://mirantedacidadehotel.com';
