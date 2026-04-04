package com.triptune.controller;

import com.triptune.dto.TripRequest;
import com.triptune.dto.TripResponse;
import com.triptune.service.TripService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // Configure properly for production
public class TripController {

    private final TripService tripService;

    @PostMapping("/generate")
    public ResponseEntity<TripResponse> generateTrip(@Valid @RequestBody TripRequest request) {
        try {
            TripResponse response = tripService.generateTrip(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}