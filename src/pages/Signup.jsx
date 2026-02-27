import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { GlassCard } from '../components/GlassCard.jsx'

function isAuthed() {
  return localStorage.getItem('triptune_auth') === 'true'
}

export function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (isAuthed()) return <Navigate to="/planner" replace />

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('triptune_auth', 'true')
    navigate('/planner')
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-violet-100 via-fuchsia-50 to-indigo-100 relative overflow-hidden text-slate-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-44 -right-24 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-48 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-300/30 blur-3xl animate-pulse-slow" />
      </div>
      <div className="bg-noise-soft absolute inset-0" />

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-6 sm:p-7">
            <div className="space-y-2 text-center">
              <p className="text-xs text-slate-600">Start planning</p>
              <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
              <p className="text-sm text-slate-600">
                Get your premium planner in seconds.
              </p>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-800" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl bg-white/55 text-slate-900 placeholder:text-slate-500 border border-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-300/70"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-800" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl bg-white/55 text-slate-900 placeholder:text-slate-500 border border-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-300/70"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-800" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full rounded-2xl bg-white/55 text-slate-900 placeholder:text-slate-500 border border-white/70 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-300/70"
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2, scale: 1.02, boxShadow: '0 0 34px rgba(217,70,239,0.35)' }}
                whileTap={{ scale: 0.985, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="group relative w-full inline-flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-2xl"
              >
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.45)_0,_transparent_55%)] transition-opacity duration-200" />
                <span className="relative">Create account</span>
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-700">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-slate-900 hover:underline">
                Sign in
              </Link>
            </p>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  )
}

