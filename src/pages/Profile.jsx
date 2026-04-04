// src/pages/Profile.jsx
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '../components/Navbar'
import { GlassCard } from '../components/GlassCard'
import { PrimaryButton } from '../components/PrimaryButton'
import { getCurrentUser } from '../utils/auth'
import { getSavedTrips, saveGroupMemory, getGroupMemories, deleteGroupMemory } from '../utils/storage'
import { User, MapPin, Calendar, Camera, X, Upload } from 'lucide-react'

export function Profile() {
  const [user] = useState(getCurrentUser())
  const [savedTrips, setSavedTrips] = useState([])
  const [groupMemories, setGroupMemories] = useState([])
  const [showMemoryUpload, setShowMemoryUpload] = useState(false)
  const [memoryDescription, setMemoryDescription] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')

  useEffect(() => {
    setSavedTrips(getSavedTrips())
    setGroupMemories(getGroupMemories())
  }, [])

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleUploadMemory = () => {
    if (selectedFile && memoryDescription) {
      // In a real app, you'd upload to a server. Here we simulate with localStorage
      const reader = new FileReader()
      reader.onload = (e) => {
        const memory = {
          description: memoryDescription,
          imageData: e.target.result, // Base64 encoded image
          tripId: null, // Could be associated with a specific trip
        }
        saveGroupMemory(memory)
        setGroupMemories(getGroupMemories())
        setShowMemoryUpload(false)
        setMemoryDescription('')
        setSelectedFile(null)
        setPreviewUrl('')
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleDeleteMemory = (memoryId) => {
    if (window.confirm('Are you sure you want to delete this memory?')) {
      deleteGroupMemory(memoryId)
      setGroupMemories(getGroupMemories())
    }
  }

  const visitedPlaces = [...new Set(savedTrips.map(trip => trip.destination.name))]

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
            className="space-y-8"
          >
            {/* User Info */}
            <GlassCard className="p-8">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <p className="text-gray-600">{user.email}</p>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    {visitedPlaces.length} places visited
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Trip History */}
              <GlassCard className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Trip History
                </h2>

                {savedTrips.length === 0 ? (
                  <p className="text-gray-600">No trips saved yet. Start planning!</p>
                ) : (
                  <div className="space-y-4">
                    {savedTrips.slice(0, 5).map((trip) => (
                      <div key={trip.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h3 className="font-medium">{trip.destination.name}</h3>
                          <p className="text-sm text-gray-600">
                            {trip.preferences.duration} days • {new Date(trip.savedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs capitalize">
                          {trip.preferences.mood}
                        </span>
                      </div>
                    ))}
                    {savedTrips.length > 5 && (
                      <p className="text-center text-purple-600 text-sm">
                        +{savedTrips.length - 5} more trips
                      </p>
                    )}
                  </div>
                )}
              </GlassCard>

              {/* Places Visited */}
              <GlassCard className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Places Visited
                </h2>

                {visitedPlaces.length === 0 ? (
                  <p className="text-gray-600">No places visited yet. Start exploring!</p>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {visitedPlaces.map((place, index) => (
                      <div key={index} className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg text-center">
                        <MapPin className="w-6 h-6 mx-auto mb-1 text-purple-600" />
                        <p className="text-sm font-medium">{place}</p>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            </div>

            {/* Group Memories */}
            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  Group Memories
                </h2>
                <PrimaryButton onClick={() => setShowMemoryUpload(true)}>
                  <Upload className="w-4 h-4 mr-2" />
                  Add Memory
                </PrimaryButton>
              </div>

              {groupMemories.length === 0 ? (
                <div className="text-center py-8">
                  <Camera className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600">No memories yet. Share your trip photos!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupMemories.map((memory) => (
                    <div key={memory.id} className="relative group">
                      <img
                        src={memory.imageData}
                        alt={memory.description}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 rounded-lg flex items-center justify-center">
                        <button
                          onClick={() => handleDeleteMemory(memory.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="mt-2 text-sm text-gray-600">{memory.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>

            {/* Memory Upload Modal */}
            {showMemoryUpload && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <GlassCard className="p-6 w-full max-w-md mx-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Add Group Memory</h3>
                    <button
                      onClick={() => {
                        setShowMemoryUpload(false)
                        setMemoryDescription('')
                        setSelectedFile(null)
                        setPreviewUrl('')
                      }}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        value={memoryDescription}
                        onChange={(e) => setMemoryDescription(e.target.value)}
                        placeholder="Describe this memory..."
                        className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Photo
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="w-full"
                      />
                    </div>

                    {previewUrl && (
                      <div className="mt-4">
                        <img
                          src={previewUrl}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}

                    <div className="flex space-x-3">
                      <PrimaryButton
                        onClick={handleUploadMemory}
                        disabled={!selectedFile || !memoryDescription}
                        className="flex-1"
                      >
                        Upload Memory
                      </PrimaryButton>
                      <button
                        onClick={() => {
                          setShowMemoryUpload(false)
                          setMemoryDescription('')
                          setSelectedFile(null)
                          setPreviewUrl('')
                        }}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}