package com.triptune.service;

import com.triptune.dto.*;
import com.triptune.entity.Attraction;
import com.triptune.entity.Destination;
import com.triptune.repository.AttractionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TripService {

    private final RecommendationService recommendationService;
    private final AttractionScoringService attractionScoringService;
    private final ScheduleService scheduleService;
    private final AttractionRepository attractionRepository;

    public TripResponse generateTrip(TripRequest request) {
        // Step 1: Recommend destination based on preferences
        Destination destination = recommendationService.recommendDestination(request);

        // Step 2: Get and score attractions for the destination
        List<Attraction> attractions = attractionRepository.findByDestinationId(destination.getId());
        List<AttractionScoringService.ScoredAttraction> scoredAttractions = attractionScoringService.scoreAttractions(attractions, request);

        // Step 3: Generate day-wise schedule
        List<DayDTO> days = scheduleService.generateSchedule(scoredAttractions, request);

        // Step 4: Create response
        DestinationDTO destinationDTO = new DestinationDTO(
            destination.getDestinationId(),
            destination.getName(),
            destination.getCountry(),
            destination.getDescription(),
            destination.getImageUrl(),
            destination.getEcoRating(),
            destination.getCulturalRating()
        );

        String reason = generateReason(request, destination);

        return new TripResponse(destinationDTO, reason, days);
    }

    private String generateReason(TripRequest request, Destination destination) {
        return String.format("Recommended because it matches %s + %s + %s budget",
            request.getMood(),
            String.join("/", request.getTravelType()),
            request.getBudget());
    }
}