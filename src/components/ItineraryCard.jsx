// src/components/ItineraryCard.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, X, Leaf, MapPin } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Badge } from './Badge';
import { getAlternativeActivity } from '../utils/recommender';

export function ItineraryCard({ day, activities, onActivityUpdate }) {
  const [activityStates, setActivityStates] = useState(
    activities.map(() => ({ liked: null })) // null, true, or false
  );

  const handleActivityReaction = (index, liked) => {
    const newStates = [...activityStates];
    newStates[index].liked = liked;
    setActivityStates(newStates);

    if (!liked) {
      // Replace with alternative activity
      const currentActivity = activities[index];
      const alternative = getAlternativeActivity(currentActivity.name);
      const updatedActivities = [...activities];
      updatedActivities[index] = { ...currentActivity, name: alternative };
      onActivityUpdate(updatedActivities);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <GlassCard className="p-6 mb-4">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
          <MapPin className="w-6 h-6 mr-2 text-purple-600" />
          Day {day.day}: {day.title}
        </h3>

        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-purple-100"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="font-medium text-purple-700">{activity.time}</span>
                  <span className="text-gray-700">{activity.name}</span>
                </div>
                <div className="flex space-x-2">
                  {activity.eco && <Badge variant="eco"><Leaf className="w-3 h-3 mr-1" />Eco</Badge>}
                  {activity.cultural && <Badge variant="cultural"><MapPin className="w-3 h-3 mr-1" />Culture</Badge>}
                </div>
              </div>

              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => handleActivityReaction(index, true)}
                  className={`p-2 rounded-full transition-colors ${
                    activityStates[index].liked === true
                      ? 'bg-green-100 text-green-600'
                      : 'hover:bg-green-50 text-gray-400 hover:text-green-500'
                  }`}
                >
                  <Heart className="w-5 h-5" fill={activityStates[index].liked === true ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={() => handleActivityReaction(index, false)}
                  className={`p-2 rounded-full transition-colors ${
                    activityStates[index].liked === false
                      ? 'bg-red-100 text-red-600'
                      : 'hover:bg-red-50 text-gray-400 hover:text-red-500'
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}