// src/utils/storage.js
export const saveTrip = (trip) => {
  const trips = getSavedTrips();
  const newTrip = {
    id: Date.now().toString(),
    ...trip,
    savedAt: new Date().toISOString(),
  };
  trips.push(newTrip);
  localStorage.setItem('triptune_saved_trips', JSON.stringify(trips));
  return newTrip;
};

export const getSavedTrips = () => {
  return JSON.parse(localStorage.getItem('triptune_saved_trips') || '[]');
};

export const deleteTrip = (tripId) => {
  const trips = getSavedTrips().filter(trip => trip.id !== tripId);
  localStorage.setItem('triptune_saved_trips', JSON.stringify(trips));
};

export const saveGroupMemory = (memory) => {
  const memories = getGroupMemories();
  const newMemory = {
    id: Date.now().toString(),
    ...memory,
    uploadedAt: new Date().toISOString(),
  };
  memories.push(newMemory);
  localStorage.setItem('triptune_group_memories', JSON.stringify(memories));
  return newMemory;
};

export const getGroupMemories = () => {
  return JSON.parse(localStorage.getItem('triptune_group_memories') || '[]');
};

export const deleteGroupMemory = (memoryId) => {
  const memories = getGroupMemories().filter(memory => memory.id !== memoryId);
  localStorage.setItem('triptune_group_memories', JSON.stringify(memories));
};