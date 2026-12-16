import { MotionConfig } from 'motion/react'
import { Toaster } from '@/components/ui/sonner'
import { Benefits } from '@/components/Benefits'
import { Contacts, MobileBar, Promo } from '@/components/Closing'
import { Complex, Foundation } from '@/components/Complex'
import { Configurator } from '@/components/Configurator'
import { LeadDialog, QuizDialog } from '@/components/Forms'
import { GateTypes } from '@/components/GateTypes'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Portfolio } from '@/components/Portfolio'
import { Process } from '@/components/Process'
import { UIProvider } from '@/lib/ui-store'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <UIProvider>
        <Header />
        <main id="main">
          <Hero />
          <Benefits />
          <Portfolio />
          <GateTypes />
          <Configurator />
          <Complex />
          <Foundation />
          <Process />
          <Promo />
        </main>
        <Contacts />
        <MobileBar />
        <QuizDialog />
        <LeadDialog />
        <Toaster position="top-center" />
      </UIProvider>
    </MotionConfig>
  )
}
