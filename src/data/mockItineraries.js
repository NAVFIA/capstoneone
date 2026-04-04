// src/data/mockItineraries.js
export const itineraries = {
  rishikesh: {
    destination: 'Rishikesh',
    days: [
      {
        day: 1,
        title: 'Arrival and River Rafting',
        activities: [
          { time: 'Morning', name: 'Arrival and check-in', eco: true, cultural: false },
          { time: 'Afternoon', name: 'River rafting on Ganges', eco: true, cultural: false },
          { time: 'Evening', name: 'Visit Beatles Ashram', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'Adventure and Spirituality',
        activities: [
          { time: 'Morning', name: 'Trek to Neer Garh waterfall', eco: true, cultural: false },
          { time: 'Afternoon', name: 'Yoga session', eco: false, cultural: true },
          { time: 'Evening', name: 'Bonfire and music', eco: false, cultural: false },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Visit local markets', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  ooty: {
    destination: 'Ooty',
    days: [
      {
        day: 1,
        title: 'Arrival and Botanical Gardens',
        activities: [
          { time: 'Morning', name: 'Arrival and check-in', eco: true, cultural: false },
          { time: 'Afternoon', name: 'Visit Botanical Gardens', eco: true, cultural: false },
          { time: 'Evening', name: 'Tea tasting', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'Nature and Relaxation',
        activities: [
          { time: 'Morning', name: 'Horse riding', eco: true, cultural: false },
          { time: 'Afternoon', name: 'Visit Doddabetta Peak', eco: true, cultural: false },
          { time: 'Evening', name: 'Relax at hotel', eco: false, cultural: false },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Visit local markets', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  jaipur: {
    destination: 'Jaipur',
    days: [
      {
        day: 1,
        title: 'Palaces and Forts',
        activities: [
          { time: 'Morning', name: 'Visit City Palace', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Amber Fort', eco: false, cultural: true },
          { time: 'Evening', name: 'Hawa Mahal', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'Culture and Heritage',
        activities: [
          { time: 'Morning', name: 'Jantar Mantar', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Local cuisine experience', eco: false, cultural: true },
          { time: 'Evening', name: 'Light show at forts', eco: false, cultural: true },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Shopping at markets', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  goa: {
    destination: 'Goa',
    days: [
      {
        day: 1,
        title: 'Beach and Food',
        activities: [
          { time: 'Morning', name: 'Beach relaxation', eco: true, cultural: false },
          { time: 'Afternoon', name: 'Seafood lunch', eco: false, cultural: true },
          { time: 'Evening', name: 'Sunset cruise', eco: true, cultural: false },
        ],
      },
      {
        day: 2,
        title: 'Adventure and Culture',
        activities: [
          { time: 'Morning', name: 'Scuba diving', eco: true, cultural: false },
          { time: 'Afternoon', name: 'Visit spice plantations', eco: true, cultural: true },
          { time: 'Evening', name: 'Beach party', eco: false, cultural: false },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Local markets', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  kerala: {
    destination: 'Kerala',
    days: [
      {
        day: 1,
        title: 'Backwaters and Nature',
        activities: [
          { time: 'Morning', name: 'Houseboat cruise', eco: true, cultural: false },
          { time: 'Afternoon', name: 'Visit wildlife sanctuary', eco: true, cultural: false },
          { time: 'Evening', name: 'Cultural performance', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'Spices and Culture',
        activities: [
          { time: 'Morning', name: 'Spice plantation tour', eco: true, cultural: true },
          { time: 'Afternoon', name: 'Ayurvedic massage', eco: false, cultural: true },
          { time: 'Evening', name: 'Traditional dinner', eco: false, cultural: true },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Visit local temple', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  agra: {
    destination: 'Agra',
    days: [
      {
        day: 1,
        title: 'Taj Mahal and Monuments',
        activities: [
          { time: 'Morning', name: 'Visit Taj Mahal', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Agra Fort', eco: false, cultural: true },
          { time: 'Evening', name: 'Sunset at Taj', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'History and Culture',
        activities: [
          { time: 'Morning', name: 'Itmad-ud-Daula', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Local markets', eco: false, cultural: true },
          { time: 'Evening', name: 'Cultural show', eco: false, cultural: true },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Last visit to Taj', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  darjeeling: {
    destination: 'Darjeeling',
    days: [
      {
        day: 1,
        title: 'Tea Gardens and Views',
        activities: [
          { time: 'Morning', name: 'Tea plantation tour', eco: true, cultural: true },
          { time: 'Afternoon', name: 'Tiger Hill sunrise', eco: true, cultural: false },
          { time: 'Evening', name: 'Tea tasting', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'Culture and Nature',
        activities: [
          { time: 'Morning', name: 'Visit monasteries', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Hiking trails', eco: true, cultural: false },
          { time: 'Evening', name: 'Local cuisine', eco: false, cultural: true },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Market shopping', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
  varanasi: {
    destination: 'Varanasi',
    days: [
      {
        day: 1,
        title: 'Spiritual Awakening',
        activities: [
          { time: 'Morning', name: 'Ganges boat ride', eco: true, cultural: true },
          { time: 'Afternoon', name: 'Visit temples', eco: false, cultural: true },
          { time: 'Evening', name: 'Aarti ceremony', eco: false, cultural: true },
        ],
      },
      {
        day: 2,
        title: 'Culture and History',
        activities: [
          { time: 'Morning', name: 'Sarnath excursion', eco: false, cultural: true },
          { time: 'Afternoon', name: 'Silk weaving demo', eco: false, cultural: true },
          { time: 'Evening', name: 'Meditation session', eco: false, cultural: true },
        ],
      },
      {
        day: 3,
        title: 'Departure',
        activities: [
          { time: 'Morning', name: 'Final boat ride', eco: true, cultural: true },
          { time: 'Afternoon', name: 'Departure', eco: false, cultural: false },
        ],
      },
    ],
  },
};