import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { PROFILES, RAL } from '@/data'

export type LeadKind = 'order' | 'price' | 'kit'

type Store = {
  quizOpen: boolean
  setQuizOpen: (v: boolean) => void
  lead: LeadKind
  leadOpen: boolean
  openLead: (k: LeadKind) => void
  closeLead: () => void
  profileId: (typeof PROFILES)[number]['id']
  setProfileId: (id: (typeof PROFILES)[number]['id']) => void
  ralCode: (typeof RAL)[number]['code']
  setRalCode: (c: (typeof RAL)[number]['code']) => void
}

const Ctx = createContext<Store | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [quizOpen, setQuizOpen] = useState(false)
  const [lead, setLead] = useState<LeadKind>('order')
  const [leadOpen, setLeadOpen] = useState(false)
  const [profileId, setProfileId] = useState<Store['profileId']>('alu-h')
  const [ralCode, setRalCode] = useState<Store['ralCode']>('RAL 8017')

  const value = useMemo<Store>(
    () => ({
      quizOpen,
      setQuizOpen,
      lead,
      leadOpen,
      openLead: (k: LeadKind) => {
        setLead(k)
        setLeadOpen(true)
      },
      closeLead: () => setLeadOpen(false),
      profileId,
      setProfileId,
      ralCode,
      setRalCode,
    }),
    [quizOpen, lead, leadOpen, profileId, ralCode],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUI() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useUI outside UIProvider')
  return v
}

// eslint-disable-next-line react-refresh/only-export-components
export const ralHex = (code: string) => RAL.find((r) => r.code === code)?.hex ?? '#4a3530'
