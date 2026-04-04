package com.triptune.util;

import com.triptune.dto.TripRequest;
import com.triptune.entity.Attraction;
import com.triptune.entity.Destination;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
@Slf4j
public class RecommendationEngine {

    private static final double MOOD_WEIGHT = 0.4;
    private static final double BUDGET_WEIGHT = 0.2;
    private static final double TRAVEL_TYPE_WEIGHT = 0.2;
    private static final double ECO_WEIGHT = 0.1;
    private static final double CULTURAL_WEIGHT = 0.1;

    public List<Destination> recommendDestinations(List<Destination> destinations, TripRequest request) {
        log.info("Recommending destinations for request: {}", request);

        return destinations.stream()
                .map(dest -> new DestinationScore(dest, calculateDestinationScore(dest, request)))
                .sorted((a, b) -> Double.compare(b.score, a.score))
                .map(ds -> ds.destination)
                .collect(Collectors.toList());
    }

    public List<Attraction> selectAttractionsForItinerary(List<Attraction> attractions, TripRequest request, int days) {
        log.info("Selecting attractions for {} days itinerary", days);

        // Score all attractions
        List<AttractionScore> scoredAttractions = attractions.stream()
                .map(attr -> new AttractionScore(attr, calculateAttractionScore(attr, request)))
                .sorted((a, b) -> Double.compare(b.score, a.score))
                .collect(Collectors.toList());

        // Select attractions using greedy algorithm to fit into days
        return selectOptimalAttractions(scoredAttractions, days);
    }

    private double calculateDestinationScore(Destination destination, TripRequest request) {
        double score = 0.0;

        // Mood matching (40%)
        if (destination.getMood().equalsIgnoreCase(request.getMood())) {
            score += MOOD_WEIGHT;
        }

        // Budget matching (20%)
        if (destination.getBudget().equalsIgnoreCase(request.getBudget())) {
            score += BUDGET_WEIGHT;
        }

        // Travel type matching (20%)
        if (destination.getTravelTypes().contains(request.getTravelType().toLowerCase())) {
            score += TRAVEL_TYPE_WEIGHT;
        }

        // Eco rating (10%) - higher eco rating is better for eco-conscious travelers
        if (request.isEcoFriendly()) {
            score += (destination.getEcoRating() / 10.0) * ECO_WEIGHT;
        }

        // Cultural rating (10%) - higher cultural rating is better for cultural trips
        if (request.isCultural()) {
            score += (destination.getCulturalRating() / 10.0) * CULTURAL_WEIGHT;
        }

        return score;
    }

    private double calculateAttractionScore(Attraction attraction, TripRequest request) {
        double score = 0.0;

        // Mood matching (40%)
        if (attraction.getMood().equalsIgnoreCase(request.getMood())) {
            score += MOOD_WEIGHT;
        }

        // Budget matching (20%)
        if (attraction.getBudget().equalsIgnoreCase(request.getBudget())) {
            score += BUDGET_WEIGHT;
        }

        // Travel type matching (20%)
        if (attraction.getTravelTypes().contains(request.getTravelType().toLowerCase())) {
            score += TRAVEL_TYPE_WEIGHT;
        }

        // Eco score (10%)
        if (request.isEcoFriendly()) {
            score += (attraction.getEcoScore() / 10.0) * ECO_WEIGHT;
        }

        // Cultural score (10%)
        if (request.isCultural()) {
            score += (attraction.getCulturalScore() / 10.0) * CULTURAL_WEIGHT;
        }

        return score;
    }

    private List<Attraction> selectOptimalAttractions(List<AttractionScore> scoredAttractions, int days) {
        List<Attraction> selected = new ArrayList<>();
        Set<String> usedTimeSlots = new HashSet<>();

        // Group attractions by time slot
        Map<String, List<AttractionScore>> timeSlotGroups = scoredAttractions.stream()
                .collect(Collectors.groupingBy(as -> as.attraction.getTimeSlot()));

        // For each day, select one attraction per time slot (max 3 per day)
        for (int day = 0; day < days; day++) {
            List<Attraction> dayAttractions = new ArrayList<>();
            Set<String> dayTimeSlots = new HashSet<>();

            // Try to get one attraction per time slot priority: Morning, Afternoon, Evening
            String[] preferredSlots = {"Morning", "Afternoon", "Evening"};

            for (String slot : preferredSlots) {
                List<AttractionScore> slotAttractions = timeSlotGroups.getOrDefault(slot, new ArrayList<>())
                        .stream()
                        .filter(as -> !usedTimeSlots.contains(as.attraction.getName()))
                        .collect(Collectors.toList());

                if (!slotAttractions.isEmpty()) {
                    // Take the highest scored attraction for this slot
                    AttractionScore best = slotAttractions.get(0);
                    dayAttractions.add(best.attraction);
                    usedTimeSlots.add(best.attraction.getName());
                    dayTimeSlots.add(slot);
                }

                // Limit to 3 attractions per day
                if (dayAttractions.size() >= 3) break;
            }

            selected.addAll(dayAttractions);
        }

        return selected;
    }

    private static class DestinationScore {
        final Destination destination;
        final double score;

        DestinationScore(Destination destination, double score) {
            this.destination = destination;
            this.score = score;
        }
    }

    private static class AttractionScore {
        final Attraction attraction;
        final double score;

        AttractionScore(Attraction attraction, double score) {
            this.attraction = attraction;
            this.score = score;
        }
    }
}