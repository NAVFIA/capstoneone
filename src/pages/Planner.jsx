import { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '../components/Navbar'
import { GlassCard } from '../components/GlassCard'
import { InputField } from '../components/InputField'
import { PrimaryButton } from '../components/PrimaryButton'
import { ItineraryCard } from '../components/ItineraryCard'
import { getRecommendation } from '../utils/recommender'
import { saveTrip } from '../utils/storage'
import { getCurrentUser } from '../utils/auth'

export function Planner() {
  const [preferences, setPreferences] = useState({
    mood: '',
    budget: '',
    travelType: [],
    people: 1,
    duration: 3,
  })
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(false)

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
  }

  const handleGenerate = () => {
    setLoading(true)
    // Simulate API call delay
    setTimeout(() => {
      const result = getRecommendation(preferences)
      setRecommendation(result)
      setLoading(false)
    }, 1000)
  }

  const handleSaveTrip = () => {
    if (recommendation) {
      const tripData = {
        ...recommendation,
        preferences,
        userId: getCurrentUser().id,
      }
      saveTrip(tripData)
      alert('Trip saved successfully!')
    }
  }

  const handleActivityUpdate = (dayIndex, updatedActivities) => {
    if (recommendation) {
      const updatedItinerary = { ...recommendation.itinerary }
      updatedItinerary.days[dayIndex].activities = updatedActivities
      setRecommendation(prev => ({ ...prev, itinerary: updatedItinerary }))
    }
  }

  const moodOptions = [
    { value: 'relaxed', label: 'Relaxed' },
    { value: 'adventure', label: 'Adventure' },
    { value: 'cultural', label: 'Cultural' },
    { value: 'foodie', label: 'Foodie' },
    { value: 'nature', label: 'Nature' },
  ]

  const budgetOptions = [
    { value: 'low', label: 'Low Budget' },
    { value: 'medium', label: 'Medium Budget' },
    { value: 'high', label: 'High Budget' },
  ]

  const travelTypeOptions = [
    { value: 'family', label: 'Family' },
    { value: 'friends', label: 'Friends' },
    { value: 'couple', label: 'Couple' },
    { value: 'solo', label: 'Solo' },
    { value: 'colleagues', label: 'Colleagues' },
    { value: 'siblings', label: 'Siblings' },
  ]

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50 relative overflow-hidden text-gray-900">
      {/* Background animated blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-44 -right-24 h-96 w-96 rounded-full bg-purple-300/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-48 -left-24 h-[28rem] w-[28rem] rounded-full bg-pink-300/20 blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <GlassCard className="p-8">
              <h1 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Plan Your Perfect Trip
              </h1>
              <p className="text-center text-gray-600 mb-8">
                Tell us how you feel and we'll create a personalized itinerary just for you
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
                  <select
                    value={preferences.mood}
                    onChange={(e) => handlePreferenceChange('mood', e.target.value)}
                    className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  >
                    <option value="">Select mood</option>
                    {moodOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
                  <select
                    value={preferences.budget}
                    onChange={(e) => handlePreferenceChange('budget', e.target.value)}
                    className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  >
                    <option value="">Select budget</option>
                    {budgetOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Travel Type</label>
                  <select
                    value={preferences.travelType[0] || ''}
                    onChange={(e) => handlePreferenceChange('travelType', [e.target.value])}
                    className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  >
                    <option value="">Select travel type</option>
                    {travelTypeOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Number of People</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={preferences.people}
                    onChange={(e) => handlePreferenceChange('people', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (days)</label>
                  <input
                    type="number"
                    min="1"
                    max="14"
                    value={preferences.duration}
                    onChange={(e) => handlePreferenceChange('duration', parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                  />
                </div>

                <div className="flex items-end">
                  <PrimaryButton
                    onClick={handleGenerate}
                    disabled={loading || !preferences.mood || !preferences.budget || !preferences.travelType.length}
                    className="w-full"
                  >
                    {loading ? 'Generating...' : 'Generate My Trip'}
                  </PrimaryButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {recommendation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-8 mb-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold mb-2">Your Recommended Destination</h2>
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <img
                      src={recommendation.destination.image}
                      alt={recommendation.destination.name}
                      className="w-24 h-24 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">{recommendation.destination.name}</h3>
                      <p className="text-gray-600">{recommendation.destination.description}</p>
                    </div>
                  </div>
                  <p className="text-purple-600 font-medium">{recommendation.reason}</p>
                </div>

                <div className="text-center">
                  <PrimaryButton onClick={handleSaveTrip}>
                    Save This Trip
                  </PrimaryButton>
                </div>
              </GlassCard>

              <div className="space-y-6">
                {recommendation.itinerary.days.map((day, index) => (
                  <ItineraryCard
                    key={index}
                    day={day}
                    activities={day.activities}
                    onActivityUpdate={(updatedActivities) => handleActivityUpdate(index, updatedActivities)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}

