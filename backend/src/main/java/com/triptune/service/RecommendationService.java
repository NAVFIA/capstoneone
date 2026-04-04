package com.triptune.service;

import com.triptune.dto.TripRequest;
import com.triptune.entity.Destination;
import com.triptune.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final DestinationRepository destinationRepository;

    public Destination recommendDestination(TripRequest request) {
        String mood = request.getMood();
        String budget = request.getBudget();
        // Assuming travelType is a single string for simplicity, but existing is List
        // For now, take the first one or handle as list
        String travelType = request.getTravelType().get(0); // Take first for rule-based

        // Rule-based destination selection
        if ("adventure".equals(mood) && "low".equals(budget) && "friends".equals(travelType)) {
            return destinationRepository.findByDestinationId("rishikesh")
                .orElseThrow(() -> new RuntimeException("Destination not found"));
        } else if ("relaxed".equals(mood) && "medium".equals(budget) && "family".equals(travelType)) {
            return destinationRepository.findByDestinationId("ooty")
                .orElseThrow(() -> new RuntimeException("Destination not found"));
        }
        // Add more rules as needed

        // Default fallback
        return destinationRepository.findAll().stream().findFirst()
            .orElseThrow(() -> new RuntimeException("No destinations available"));
    }
}