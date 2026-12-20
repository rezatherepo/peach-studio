'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type Language = 'English' | 'Español' | 'Deutsch' | 'Français'
type CopyKey = 'Explore' | 'Library' | 'Peaches' | 'Pricing' | 'Account' | 'Help & safety' | 'Your studio' | 'Legal' | 'Scenes' | 'How it works' | 'Support' | 'Privacy' | 'Terms' | 'Invite a friend' | 'Browse scenes' | 'See how it works' | 'Find your kind of moment' | 'Your face.' | 'Your scene.'
const translations: Record<Language, Partial<Record<CopyKey, string>>> = {
  English: {},
  Español: { Explore: 'Explorar', Library: 'Biblioteca', Peaches: 'Melocotones', Pricing: 'Precios', Account: 'Cuenta', 'Help & safety': 'Ayuda y seguridad', 'Your studio': 'Tu estudio', Legal: 'Legal', Scenes: 'Escenas', 'How it works': 'Cómo funciona', Support: 'Soporte', Privacy: 'Privacidad', Terms: 'Términos', 'Invite a friend': 'Invita a un amigo', 'Browse scenes': 'Ver escenas', 'See how it works': 'Cómo funciona', 'Find your kind of moment': 'Encuentra tu momento', 'Your face.': 'Tu rostro.', 'Your scene.': 'Tu escena.' },
  Deutsch: { Explore: 'Entdecken', Library: 'Bibliothek', Peaches: 'Peaches', Pricing: 'Preise', Account: 'Konto', 'Help & safety': 'Hilfe & Sicherheit', 'Your studio': 'Dein Studio', Legal: 'Rechtliches', Scenes: 'Szenen', 'How it works': 'So funktioniert’s', Support: 'Support', Privacy: 'Datenschutz', Terms: 'Nutzungsbedingungen', 'Invite a friend': 'Freunde einladen', 'Browse scenes': 'Szenen ansehen', 'See how it works': 'So funktioniert’s', 'Find your kind of moment': 'Finde deinen Moment', 'Your face.': 'Dein Gesicht.', 'Your scene.': 'Deine Szene.' },
  Français: { Explore: 'Explorer', Library: 'Bibliothèque', Peaches: 'Peaches', Pricing: 'Tarifs', Account: 'Compte', 'Help & safety': 'Aide et sécurité', 'Your studio': 'Votre studio', Legal: 'Mentions légales', Scenes: 'Scènes', 'How it works': 'Comment ça marche', Support: 'Assistance', Privacy: 'Confidentialité', Terms: 'Conditions', 'Invite a friend': 'Inviter un ami', 'Browse scenes': 'Voir les scènes', 'See how it works': 'Comment ça marche', 'Find your kind of moment': 'Trouvez votre moment', 'Your face.': 'Votre visage.', 'Your scene.': 'Votre scène.' },
}
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: CopyKey) => string }
const LanguageContext = createContext<LanguageContextValue | null>(null)
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('English')
  useEffect(() => { const saved = localStorage.getItem('peach-language'); if (saved && saved in translations) setLanguageState(saved as Language) }, [])
  const setLanguage = (next: Language) => { setLanguageState(next); localStorage.setItem('peach-language', next) }
  const value = useMemo(() => ({ language, setLanguage, t: (key: CopyKey) => translations[language][key] || key }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
export function useLanguage() { const value = useContext(LanguageContext); if (!value) throw new Error('useLanguage must be used within LanguageProvider'); return value }
export const languages: Language[] = ['English', 'Español', 'Deutsch', 'Français']
