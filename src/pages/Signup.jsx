import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { GlassCard } from '../components/GlassCard'
import { InputField } from '../components/InputField'
import { PrimaryButton } from '../components/PrimaryButton'
import { signup, isAuthenticated } from '../utils/auth'

export function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated()) return <Navigate to="/planner" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = signup(name, email, password)

    if (result.success) {
      navigate('/planner')
    } else {
      setError(result.error)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50 relative overflow-hidden text-gray-900">
      {/* Background animated blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-44 -right-24 h-96 w-96 rounded-full bg-purple-300/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-48 -left-24 h-[28rem] w-[28rem] rounded-full bg-pink-300/20 blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-8">
            <div className="space-y-2 text-center mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Join Triptune
              </h1>
              <p className="text-gray-600">
                Start planning your perfect mood-based journey
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <InputField
                label="Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                required
              />

              <InputField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />

              <InputField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a strong password"
                required
              />

              {error && (
                <p className="text-red-600 text-sm text-center">{error}</p>
              )}

              <PrimaryButton
                onClick={handleSubmit}
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </PrimaryButton>
            </form>

            <p className="mt-8 text-center text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-purple-600 hover:text-purple-700 transition-colors">
                Sign in
              </Link>
            </p>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  )
}

