package com.triptune.service;

import com.triptune.dto.ProfileDTO;
import com.triptune.dto.SavedTripDTO;
import com.triptune.entity.User;
import com.triptune.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final UserRepository userRepository;
    private final SavedTripService savedTripService;

    public ProfileDTO getProfile(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));

        List<SavedTripDTO> tripHistory = savedTripService.getSavedTripsByUserId(userId);

        List<String> visitedPlaces = tripHistory.stream()
            .map(SavedTripDTO::getDestinationName)
            .distinct()
            .collect(Collectors.toList());

        return new ProfileDTO(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getCreatedAt(),
            visitedPlaces,
            tripHistory
        );
    }
}