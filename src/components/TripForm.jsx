import { motion } from 'framer-motion'
import { useCallback } from 'react'
import { Sparkles, IndianRupee, CalendarDays } from 'lucide-react'

const formItemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
}

export function TripForm({ mood, onMoodChange, onGenerate }) {
  const handleSubmit = useCallback((event) => {
    event.preventDefault()
    onGenerate?.()
  }, [onGenerate])

  return (
    <motion.form
      className="space-y-6"
      onSubmit={handleSubmit}
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
    >
      {/* Mood */}
      <motion.div className="space-y-2" variants={formItemVariants}>
        <label
          htmlFor="mood"
          className="flex items-center justify-between text-xs font-medium text-slate-800"
        >
          <span>Mood</span>
          <span className="text-[0.7rem] uppercase tracking-[0.2em] text-slate-500">
            How do you want to feel?
          </span>
        </label>

        <div className="flex items-center gap-3 rounded-2xl bg-white/55 border border-white/70 px-3.5 py-2.5 shadow-inner shadow-indigo-900/5 focus-within:ring-2 focus-within:ring-fuchsia-300/60 transition-all duration-200">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/55 text-indigo-700 border border-white/70">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="relative w-full">
            <select
              id="mood"
              value={mood}
              onChange={(event) => onMoodChange?.(event.target.value)}
              className="w-full appearance-none bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none pr-7"
            >
              <option value="" disabled>
                Select a mood
              </option>
              <option value="relaxed">Relaxed</option>
              <option value="adventure">Adventure</option>
              <option value="cultural">Cultural</option>
              <option value="foodie">Foodie</option>
              <option value="nature">Nature</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1.5 text-slate-500">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M7 10l5 5 5-5H7z" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Budget & Days */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <motion.div className="space-y-2" variants={formItemVariants}>
          <label
            htmlFor="budget"
            className="flex items-center justify-between text-xs font-medium text-slate-800"
          >
            <span>Budget</span>
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-slate-500">
              Total spend
            </span>
          </label>
          <div className="flex items-center gap-2 rounded-2xl bg-white/55 border border-white/70 px-3.5 py-2.5 shadow-inner shadow-indigo-900/5 focus-within:ring-2 focus-within:ring-fuchsia-300/60 transition-all duration-200">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/55 text-indigo-700 border border-white/70">
              <IndianRupee className="h-4 w-4" />
            </span>
            <input
              id="budget"
              type="number"
              min={0}
              placeholder="e.g. 1500"
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />
          </div>
        </motion.div>

        <motion.div className="space-y-2" variants={formItemVariants}>
          <label
            htmlFor="days"
            className="flex items-center justify-between text-xs font-medium text-slate-800"
          >
            <span>Days</span>
            <span className="text-[0.7rem] uppercase tracking-[0.2em] text-slate-500">
              Trip length
            </span>
          </label>
          <div className="flex items-center gap-2 rounded-2xl bg-white/55 border border-white/70 px-3.5 py-2.5 shadow-inner shadow-indigo-900/5 focus-within:ring-2 focus-within:ring-fuchsia-300/60 transition-all duration-200">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/55 text-indigo-700 border border-white/70">
              <CalendarDays className="h-4 w-4" />
            </span>
            <input
              id="days"
              type="number"
              min={1}
              placeholder="e.g. 5"
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />
          </div>
        </motion.div>
      </div>

      {/* Generate button */}
      <motion.button
        type="submit"
        whileHover={{
          y: -2,
          scale: 1.02,
          boxShadow: '0 0 40px rgba(168,85,247,0.22)',
        }}
        whileTap={{ scale: 0.985, y: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 px-4 py-3.5 text-sm font-semibold text-white shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white transition-all duration-200"
      >
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35)_0,_transparent_55%)] transition-opacity duration-200" />
        <span className="pointer-events-none absolute -inset-12 opacity-0 group-hover:opacity-100 blur-2xl bg-[radial-gradient(circle,_rgba(217,70,239,0.18)_0,_transparent_60%)] transition-opacity duration-200" />
        <span className="relative flex items-center gap-2">
          Generate Plan
          <span className="h-4 w-[1px] bg-slate-900/40" />
          <svg
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        </span>
      </motion.button>
    </motion.form>
  )
}

