package com.triptune.service;

import com.triptune.dto.TripRequest;
import com.triptune.entity.Attraction;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttractionScoringService {

    public List<ScoredAttraction> scoreAttractions(List<Attraction> attractions, TripRequest request) {
        return attractions.stream()
            .map(attraction -> scoreAttraction(attraction, request))
            .sorted((a, b) -> Double.compare(b.getScore(), a.getScore()))
            .collect(Collectors.toList());
    }

    private ScoredAttraction scoreAttraction(Attraction attraction, TripRequest request) {
        double score = 0.0;

        // Mood match (40% weight)
        if (attraction.getMood().equals(request.getMood())) {
            score += 40;
        }

        // Budget match (20% weight)
        if (attraction.getBudget().equals(request.getBudget())) {
            score += 20;
        }

        // Travel type match (20% weight)
        boolean travelTypeMatch = request.getTravelType().stream()
            .anyMatch(type -> attraction.getTravelTypes().contains(type));
        if (travelTypeMatch) {
            score += 20;
        }

        // Eco score (10% weight)
        score += (attraction.getEcoScore() / 10.0) * 10;

        // Cultural score (10% weight)
        score += (attraction.getCulturalScore() / 10.0) * 10;

        return new ScoredAttraction(attraction, score);
    }

    // Helper class for scoring attractions
    public static class ScoredAttraction {
        private final Attraction attraction;
        private final double score;

        public ScoredAttraction(Attraction attraction, double score) {
            this.attraction = attraction;
            this.score = score;
        }

        public Attraction getAttraction() {
            return attraction;
        }

        public double getScore() {
            return score;
        }
    }
}