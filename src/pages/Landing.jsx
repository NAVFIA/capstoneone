import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Leaf, Calendar } from 'lucide-react'
import { FeatureCard } from '../components/FeatureCard'

const featureItems = [
  {
    title: 'Mood-Based Planning',
    description: 'Tell us how you feel and get personalized travel recommendations that match your vibe.',
    Icon: Heart,
  },
  {
    title: 'Eco & Cultural Itineraries',
    description: 'Discover sustainable activities and cultural experiences that enrich your journey.',
    Icon: Leaf,
  },
  {
    title: 'Smart Day-Wise Scheduling',
    description: 'Perfectly balanced daily plans that optimize your time and energy throughout the trip.',
    Icon: Calendar,
  },
]

export function Landing() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50 text-gray-900 relative overflow-hidden">
      {/* Background animated blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-32 h-96 w-96 rounded-full bg-purple-300/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-28 h-[28rem] w-[28rem] rounded-full bg-pink-300/20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-purple-200/25 blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-10 sm:py-14">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto w-full max-w-4xl text-center"
        >
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 bg-clip-text text-transparent mb-6">
            Triptune
          </h1>
          <p className="text-xl sm:text-2xl text-purple-700 font-medium mb-4">
            How do you feel? We'll plan the trip.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mb-10">
            Experience mood-based eco and cultural tourism planning. Unlike traditional travel apps,
            Triptune creates personalized itineraries based on your current mood, budget, and travel preferences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/signup"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 border-2 border-purple-300 text-purple-700 font-semibold rounded-xl hover:bg-purple-50 transition-all duration-300 text-lg"
            >
              Login
            </Link>
          </div>
        </motion.section>

        {/* Features grid */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.2 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-16"
        >
          {featureItems.map(({ title, description, Icon }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
            >
              <FeatureCard icon={Icon} title={title} description={description} />
            </motion.div>
          ))}
        </motion.section>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm">
          <p>&copy; 2024 Triptune. Premium travel planning for the modern explorer.</p>
        </footer>
      </main>
    </div>
  )
}

