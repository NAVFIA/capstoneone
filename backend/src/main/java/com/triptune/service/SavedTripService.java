package com.triptune.service;

import com.triptune.dto.SavedTripDTO;
import com.triptune.dto.TripRequest;
import com.triptune.dto.TripResponse;
import com.triptune.entity.SavedTrip;
import com.triptune.entity.User;
import com.triptune.entity.Destination;
import com.triptune.repository.SavedTripRepository;
import com.triptune.repository.UserRepository;
import com.triptune.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SavedTripService {

    private final SavedTripRepository savedTripRepository;
    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;

    @Transactional
    public SavedTripDTO saveTrip(Long userId, TripRequest request, TripResponse response) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

        Destination destination = destinationRepository.findByDestinationId(response.getDestination().getId())
            .orElseThrow(() -> new RuntimeException("Destination not found"));

        SavedTrip savedTrip = new SavedTrip();
        savedTrip.setUser(user);
        savedTrip.setDestination(destination);
        savedTrip.setMood(request.getMood());
        savedTrip.setBudget(request.getBudget());
        savedTrip.setTravelTypes(request.getTravelType());
        savedTrip.setPeople(request.getPeople());
        savedTrip.setDuration(request.getDuration());
        savedTrip.setReason(response.getReason());

        SavedTrip saved = savedTripRepository.save(savedTrip);

        return convertToDTO(saved);
    }

    public List<SavedTripDTO> getSavedTripsByUserId(Long userId) {
        return savedTripRepository.findByUserIdOrderBySavedAtDesc(userId)
            .stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @Transactional
    public void deleteSavedTrip(Long tripId, Long userId) {
        SavedTrip savedTrip = savedTripRepository.findById(tripId)
            .orElseThrow(() -> new RuntimeException("Saved trip not found"));

        if (!savedTrip.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this trip");
        }

        savedTripRepository.delete(savedTrip);
    }

    private SavedTripDTO convertToDTO(SavedTrip savedTrip) {
        return new SavedTripDTO(
            savedTrip.getId(),
            savedTrip.getDestination().getName(),
            savedTrip.getMood(),
            savedTrip.getBudget(),
            savedTrip.getTravelTypes(),
            savedTrip.getDuration(),
            savedTrip.getPeople(),
            savedTrip.getSavedAt(),
            savedTrip.getReason()
        );
    }
}