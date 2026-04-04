package com.triptune.controller;

import com.triptune.dto.SavedTripDTO;
import com.triptune.dto.TripRequest;
import com.triptune.dto.TripResponse;
import com.triptune.service.SavedTripService;
import com.triptune.service.TripService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved-trips")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Configure properly for production
public class SavedTripController {

    private final SavedTripService savedTripService;
    private final TripService tripService;

    @PostMapping
    public ResponseEntity<SavedTripDTO> saveTrip(
            @RequestParam Long userId,
            @Valid @RequestBody TripRequest request) {
        try {
            // First generate the trip
            TripResponse tripResponse = tripService.generateTrip(request);

            // Then save it
            SavedTripDTO savedTrip = savedTripService.saveTrip(userId, request, tripResponse);
            return ResponseEntity.ok(savedTrip);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<SavedTripDTO>> getSavedTrips(@PathVariable Long userId) {
        try {
            List<SavedTripDTO> savedTrips = savedTripService.getSavedTripsByUserId(userId);
            return ResponseEntity.ok(savedTrips);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{tripId}")
    public ResponseEntity<Void> deleteSavedTrip(
            @PathVariable Long tripId,
            @RequestParam Long userId) {
        try {
            savedTripService.deleteSavedTrip(tripId, userId);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}