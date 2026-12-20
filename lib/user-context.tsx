'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { Notice } from '@/lib/renders-context'

type UserState = { name: string; email: string; plan: 'Starter' | 'Studio' | 'Pro'; peaches: number; freeTrialUsed: boolean; signedIn: boolean; notifications: Notice[] }
type UserContextValue = UserState & {
  spend: (amount: number, label?: string) => boolean
  add: (amount: number, label?: string) => void
  useFreeTrial: () => boolean
  unlockClean: (amount: number) => boolean
  setPlan: (plan: UserState['plan']) => void
  signIn: (profile?: { name?: string; email?: string }) => void
  signOut: () => void
  markAllRead: () => void
  addNotice: (notice: Omit<Notice, 'id' | 'createdAt' | 'read'>) => void
  resetDemo: () => void
}
const seed: UserState = { name: 'Alex', email: 'alex@example.com', plan: 'Starter', peaches: 1260, freeTrialUsed: false, signedIn: true, notifications: [
  { id: 'welcome', type: 'plan', title: 'Welcome to Peach Studio', body: 'Your studio is ready whenever you are.', createdAt: '2026-12-20T09:00:00.000Z', read: false },
  { id: 'preview', type: 'render_ready', title: 'Your free preview is ready', body: 'Your first scene is waiting in your Library.', createdAt: '2026-12-20T09:02:00.000Z', read: false },
  { id: 'plan', type: 'plan', title: 'Starter plan active', body: '1,200 Peaches have been added to your balance.', createdAt: '2026-12-20T09:05:00.000Z', read: true },
] }
const UserContext = createContext<UserContextValue | null>(null)
const STORAGE_KEY = 'peach-studio-user-v1'
export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(seed)
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => { try { const stored = localStorage.getItem(STORAGE_KEY); if (stored) setUser({ ...seed, ...JSON.parse(stored) }) } catch { localStorage.removeItem(STORAGE_KEY) } setHydrated(true) }, [])
  useEffect(() => { if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(user)) }, [user, hydrated])
  const addNotice = useCallback((notice: Omit<Notice, 'id' | 'createdAt' | 'read'>) => setUser(current => ({ ...current, notifications: [{ ...notice, id: `notice-${Date.now()}-${Math.random().toString(36).slice(2)}`, createdAt: new Date().toISOString(), read: false }, ...current.notifications] })), [])
  const spend = useCallback((amount: number, label = 'Render') => { if (amount < 0 || user.peaches < amount) return false; setUser(current => ({ ...current, peaches: current.peaches - amount })); return true }, [user.peaches])
  const add = useCallback((amount: number, label = 'Peaches added') => { const value = Math.max(0, amount); setUser(current => ({ ...current, peaches: current.peaches + value })); if (value) addNotice({ type: 'peaches_added', title: label, body: `${value.toLocaleString()} Peaches added to your balance.` }) }, [addNotice])
  const useFreeTrial = useCallback(() => { if (user.freeTrialUsed) return false; setUser(current => ({ ...current, freeTrialUsed: true })); return true }, [user.freeTrialUsed])
  const unlockClean = useCallback((amount: number) => spend(amount, 'Clean 1080p unlock'), [spend])
  const setPlan = useCallback((plan: UserState['plan']) => { const allowance = plan === 'Starter' ? 1200 : plan === 'Studio' ? 6000 : 12000; setUser(current => ({ ...current, plan, peaches: current.peaches + allowance })); addNotice({ type: 'plan', title: `You’re on ${plan}`, body: `Your ${plan} plan is now active.` }); addNotice({ type: 'peaches_added', title: `${plan} plan allowance`, body: `${allowance.toLocaleString()} Peaches added to your balance.` }) }, [addNotice])
  const signIn = useCallback((profile?: { name?: string; email?: string }) => setUser(current => ({ ...current, signedIn: true, ...(profile?.name ? { name: profile.name } : {}), ...(profile?.email ? { email: profile.email } : {}) })), [])
  const signOut = useCallback(() => setUser(current => ({ ...current, signedIn: false })), [])
  const markAllRead = useCallback(() => setUser(current => ({ ...current, notifications: current.notifications.map(item => ({ ...item, read: true })) })), [])
  const resetDemo = useCallback(() => { setUser(seed); window.dispatchEvent(new Event('peach-reset-demo')) }, [])
  const value = useMemo(() => ({ ...user, spend, add, useFreeTrial, unlockClean, setPlan, signIn, signOut, markAllRead, addNotice, resetDemo }), [user, spend, add, useFreeTrial, unlockClean, setPlan, signIn, signOut, markAllRead, addNotice, resetDemo])
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
export function useUser() { const value = useContext(UserContext); if (!value) throw new Error('useUser must be used within UserProvider'); return value }
