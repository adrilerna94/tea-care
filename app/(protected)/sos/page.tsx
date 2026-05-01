'use client'

import { useState } from 'react'
import SosTabs from './components/sos-tabs'
import BreathTest from './breath/components/breath-test'
import BreathingCard from './breath/components/breathing-card'
import RelaxationCard from './relaxation/components/relaxation-card'
import JacobsonStep from './relaxation/components/jacobson-step'
import RestTimer from './rest/components/rest-timer'

export default function SOSPage() {
  const [tab, setTab] = useState('breath')

  return (
    <div className="p-10 space-y-6">
      <h1 className="text-2xl font-bold">Ayuda SOS</h1>

      <SosTabs active={tab} onChange={setTab} />

      {/* CONTENIDO */}
      <div className="mt-6">
        {tab === 'breath' && (
          <div className="space-y-6">
            <BreathingCard />
            <BreathTest />
          </div>
        )}
        {tab === 'relax' && (
          <div className="space-y-6">
            <RelaxationCard />
            <JacobsonStep />
          </div>
        )}
        {tab === 'rest' && <RestTimer />}{' '}
      </div>
    </div>
  )
}
