// src/utils/recommender.js
import { destinations } from '../data/mockDestinations.js';
import { itineraries } from '../data/mockItineraries.js';

export const getRecommendation = (preferences) => {
  const { mood, budget, travelType, duration } = preferences;

  // Simple mock logic - in real app, this would be more sophisticated
  let recommendedDestination;

  if (mood === 'adventure' && budget === 'low' && travelType.includes('friends')) {
    recommendedDestination = destinations.find(d => d.id === 'rishikesh');
  } else if (mood === 'relaxed' && budget === 'medium' && travelType.includes('family')) {
    recommendedDestination = destinations.find(d => d.id === 'ooty');
  } else if (mood === 'cultural' && budget === 'high' && travelType.includes('couple')) {
    recommendedDestination = destinations.find(d => d.id === 'jaipur');
  } else if (mood === 'foodie' && budget === 'medium' && travelType.includes('friends')) {
    recommendedDestination = destinations.find(d => d.id === 'goa');
  } else if (mood === 'nature' && budget === 'medium' && travelType.includes('family')) {
    recommendedDestination = destinations.find(d => d.id === 'kerala');
  } else if (mood === 'cultural' && budget === 'medium' && travelType.includes('couple')) {
    recommendedDestination = destinations.find(d => d.id === 'agra');
  } else if (mood === 'relaxed' && budget === 'low' && travelType.includes('family')) {
    recommendedDestination = destinations.find(d => d.id === 'darjeeling');
  } else if (mood === 'cultural' && budget === 'low' && travelType.includes('solo')) {
    recommendedDestination = destinations.find(d => d.id === 'varanasi');
  } else {
    // Default fallback
    recommendedDestination = destinations[Math.floor(Math.random() * destinations.length)];
  }

  const itinerary = itineraries[recommendedDestination.id];

  // Adjust itinerary based on duration
  const adjustedItinerary = {
    ...itinerary,
    days: itinerary.days.slice(0, Math.min(duration, itinerary.days.length)),
  };

  return {
    destination: recommendedDestination,
    itinerary: adjustedItinerary,
    reason: `Recommended because it matches ${mood} + ${travelType.join('/')} + ${budget} budget`,
  };
};

export const getAlternativeActivity = (currentActivity) => {
  // Mock alternative activities
  const alternatives = {
    'River rafting on Ganges': 'Kayaking adventure',
    'Trek to Neer Garh waterfall': 'Mountain biking',
    'Yoga session': 'Meditation retreat',
    'Visit Botanical Gardens': 'Nature walk',
    'Horse riding': 'Cycling tour',
    'Visit City Palace': 'Museum visit',
    'Amber Fort': 'Historical walk',
    'Beach relaxation': 'Water sports',
    'Seafood lunch': 'Local food tour',
    'Houseboat cruise': 'Backwater village visit',
    'Spice plantation tour': 'Cooking class',
    'Visit Taj Mahal': 'Palace exploration',
    'Tea plantation tour': 'Garden stroll',
    'Visit monasteries': 'Cultural center',
    'Ganges boat ride': 'Temple visit',
    'Aarti ceremony': 'Spiritual discourse',
  };

  return alternatives[currentActivity] || 'Alternative activity';
};