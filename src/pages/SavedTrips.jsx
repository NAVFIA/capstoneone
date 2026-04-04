// src/pages/SavedTrips.jsx
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '../components/Navbar'
import { GlassCard } from '../components/GlassCard'
import { PrimaryButton } from '../components/PrimaryButton'
import { getSavedTrips, deleteTrip } from '../utils/storage'
import { MapPin, Calendar, Users, Trash2 } from 'lucide-react'

export function SavedTrips() {
  const [trips, setTrips] = useState([])
  const [selectedTrip, setSelectedTrip] = useState(null)

  useEffect(() => {
    setTrips(getSavedTrips())
  }, [])

  const handleDeleteTrip = (tripId) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      deleteTrip(tripId)
      setTrips(getSavedTrips())
      if (selectedTrip && selectedTrip.id === tripId) {
        setSelectedTrip(null)
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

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
          >
            <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Your Saved Trips
            </h1>

            {trips.length === 0 ? (
              <GlassCard className="p-12 text-center">
                <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <h2 className="text-xl font-semibold mb-2">No saved trips yet</h2>
                <p className="text-gray-600 mb-6">
                  Start planning your perfect trip and save it here for later.
                </p>
                <PrimaryButton onClick={() => window.location.href = '/planner'}>
                  Plan Your First Trip
                </PrimaryButton>
              </GlassCard>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {trips.map((trip) => (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <GlassCard className="p-6 cursor-pointer hover:scale-105 transition-transform">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{trip.destination.name}</h3>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {trip.preferences.duration} days
                            </div>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-2" />
                              {trip.preferences.people} people
                            </div>
                            <div className="text-xs text-gray-500">
                              Saved on {formatDate(trip.savedAt)}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteTrip(trip.id)
                          }}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex space-x-2 mb-4">
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs capitalize">
                          {trip.preferences.mood}
                        </span>
                        <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded-full text-xs capitalize">
                          {trip.preferences.budget}
                        </span>
                      </div>

                      <PrimaryButton
                        onClick={() => setSelectedTrip(trip)}
                        className="w-full text-sm py-2"
                      >
                        View Details
                      </PrimaryButton>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            )}

            {selectedTrip && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                <GlassCard className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{selectedTrip.destination.name}</h2>
                      <p className="text-gray-600">{selectedTrip.destination.description}</p>
                    </div>
                    <button
                      onClick={() => setSelectedTrip(null)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="font-semibold mb-2">Trip Details</h3>
                      <div className="space-y-2 text-sm">
                        <p><strong>Mood:</strong> {selectedTrip.preferences.mood}</p>
                        <p><strong>Budget:</strong> {selectedTrip.preferences.budget}</p>
                        <p><strong>Travel Type:</strong> {selectedTrip.preferences.travelType.join(', ')}</p>
                        <p><strong>Duration:</strong> {selectedTrip.preferences.duration} days</p>
                        <p><strong>People:</strong> {selectedTrip.preferences.people}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Destination Info</h3>
                      <div className="space-y-2 text-sm">
                        <p><strong>Location:</strong> {selectedTrip.destination.name}, {selectedTrip.destination.country}</p>
                        <p><strong>Eco Rating:</strong> {selectedTrip.destination.ecoRating}/10</p>
                        <p><strong>Cultural Rating:</strong> {selectedTrip.destination.culturalRating}/10</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold mb-4">Itinerary Overview</h3>
                    <div className="space-y-4">
                      {selectedTrip.itinerary.days.map((day, index) => (
                        <div key={index} className="border-l-4 border-purple-300 pl-4">
                          <h4 className="font-medium">{day.title}</h4>
                          <ul className="text-sm text-gray-600 mt-1">
                            {day.activities.slice(0, 2).map((activity, actIndex) => (
                              <li key={actIndex}>• {activity.name}</li>
                            ))}
                            {day.activities.length > 2 && (
                              <li className="text-purple-600">• +{day.activities.length - 2} more activities</li>
                            )}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}