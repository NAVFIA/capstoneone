import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '../components/Navbar.jsx'
import { GlassCard } from '../components/GlassCard.jsx'
import { TripForm } from '../components/TripForm.jsx'
import { ItineraryView } from '../components/ItineraryView.jsx'
import { mockItineraries } from '../data/mockData.js'

export function Planner() {
  const [mood, setMood] = useState('')
  const [itinerary, setItinerary] = useState(null)

  const handleGenerate = () => {
    const key = mood && mockItineraries[mood] ? mood : 'relaxed'
    setItinerary(mockItineraries[key])
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-violet-100 via-fuchsia-50 to-indigo-100 relative overflow-hidden text-slate-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-44 -right-24 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-48 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-300/30 blur-3xl animate-pulse-slow" />
      </div>
      <div className="bg-noise-soft absolute inset-0" />

      <div className="relative z-10">
        <Navbar showLogout />

        <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mx-auto w-full max-w-xl"
          >
            <GlassCard className="p-6 sm:p-7">
              <header className="space-y-2 text-center">
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  Trip Planner
                </h1>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Choose a mood, budget, and days—then generate a curated plan.
                </p>
              </header>

              <div className="mt-6">
                <TripForm mood={mood} onMoodChange={setMood} onGenerate={handleGenerate} />
              </div>
            </GlassCard>
          </motion.div>

          <div className="mx-auto w-full max-w-5xl">
            <ItineraryView itinerary={itinerary} />
          </div>
        </main>
      </div>
    </div>
  )
}

