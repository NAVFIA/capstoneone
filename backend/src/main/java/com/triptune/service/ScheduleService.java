package com.triptune.service;

import com.triptune.dto.ActivityDTO;
import com.triptune.dto.DayDTO;
import com.triptune.dto.TripRequest;
import com.triptune.entity.Attraction;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    public List<DayDTO> generateSchedule(List<AttractionScoringService.ScoredAttraction> scoredAttractions, TripRequest request) {
        List<DayDTO> days = new ArrayList<>();
        List<AttractionScoringService.ScoredAttraction> availableAttractions = new ArrayList<>(scoredAttractions);

        // Time slots per day (max 7 hours, so limit to 3 slots)
        List<String> timeSlots = Arrays.asList("Morning", "Afternoon", "Evening");

        for (int day = 1; day <= request.getDuration(); day++) {
            List<ActivityDTO> dayActivities = new ArrayList<>();
            String dayTitle = generateDayTitle(day, request.getDuration());

            // Assign activities to time slots (max 3 per day)
            for (String timeSlot : timeSlots) {
                Optional<AttractionScoringService.ScoredAttraction> bestAttraction = findBestAttractionForTimeSlot(
                    availableAttractions, timeSlot);

                if (bestAttraction.isPresent()) {
                    Attraction attraction = bestAttraction.get().getAttraction();
                    ActivityDTO activity = new ActivityDTO(
                        attraction.getTimeSlot(),
                        attraction.getName(),
                        attraction.getEco(),
                        attraction.getCultural()
                    );
                    dayActivities.add(activity);
                    availableAttractions.remove(bestAttraction.get());
                }
            }

            // If not enough activities, add defaults
            while (dayActivities.size() < 2) {
                ActivityDTO defaultActivity = createDefaultActivity(dayActivities.size());
                dayActivities.add(defaultActivity);
            }

            days.add(new DayDTO(day, dayTitle, dayActivities));
        }

        return days;
    }

    private Optional<AttractionScoringService.ScoredAttraction> findBestAttractionForTimeSlot(
            List<AttractionScoringService.ScoredAttraction> attractions, String timeSlot) {
        return attractions.stream()
            .filter(sa -> sa.getAttraction().getTimeSlot().equals(timeSlot))
            .findFirst();
    }

    private String generateDayTitle(int day, int totalDays) {
        if (day == 1) return "Arrival and Exploration";
        if (day == totalDays) return "Final Day and Departure";
        return "Day " + day + " Activities";
    }

    private ActivityDTO createDefaultActivity(int index) {
        List<String> defaultActivities = Arrays.asList(
            "Free time and relaxation",
            "Local exploration",
            "Rest and recharge"
        );

        return new ActivityDTO(
            index == 0 ? "Morning" : index == 1 ? "Afternoon" : "Evening",
            defaultActivities.get(Math.min(index, defaultActivities.size() - 1)),
            false,
            false
        );
    }
}