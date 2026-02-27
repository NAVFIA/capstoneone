import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Compass, Sparkles, Wand2 } from 'lucide-react'
import { GlassCard } from '../components/GlassCard.jsx'

const featureItems = [
  {
    title: 'Mood-led planning',
    description: 'Tell Triptune how you want to feel. Get a plan that matches your vibe.',
    Icon: Sparkles,
  },
  {
    title: 'Balanced days',
    description: 'Itineraries tuned for energy, pace, and time—no overstuffed schedules.',
    Icon: Wand2,
  },
  {
    title: 'Smart exploration',
    description: 'Discover culture, eco-friendly ideas, and local highlights—cleanly curated.',
    Icon: Compass,
  },
]

export function Landing() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-violet-600 via-violet-500 to-indigo-600 text-white relative overflow-hidden">
      {/* Soft radial glow + noise */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-fuchsia-300/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-28 h-96 w-96 rounded-full bg-indigo-300/35 blur-3xl" />
      </div>
      <div className="bg-noise-soft absolute inset-0" />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-10 sm:py-14">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto w-full max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-white/80 px-3 py-1 text-[0.7rem] font-medium text-slate-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            Premium mood-based travel planner
          </div>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            Triptune
          </h1>
          <p className="mt-4 text-base sm:text-lg text-violet-100/90 leading-relaxed max-w-2xl mx-auto">
            Tune your journey to your mood with beautifully balanced, mood-led itineraries
            that feel curated just for you.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/login"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 px-6 py-3 text-sm font-semibold text-violet-900 shadow-xl"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.55)_0,_transparent_55%)] transition-opacity duration-200" />
              <span className="relative">Sign in</span>
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-2xl bg-white/70 border border-white/80 px-6 py-3 text-sm font-semibold text-violet-900 shadow-sm hover:bg-white transition-colors"
            >
              Create account
            </Link>
          </div>
        </motion.section>

        {/* Features grid */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.05 }}
          className="mt-10 sm:mt-14 mb-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3"
        >
          {featureItems.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="rounded-2xl bg-white border border-violet-100 backdrop-blur-xl shadow-xl shadow-indigo-900/15 px-5 py-5 sm:px-6 sm:py-6 flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-full bg-violet-100 flex items-center justify-center shadow-sm ring-1 ring-violet-200/70">
                  <Icon className="h-5 w-5 text-violet-700" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-violet-900">
                    {title}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.section>
      </main>
    </div>
  )
}

