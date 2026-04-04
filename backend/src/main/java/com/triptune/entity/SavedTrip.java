package com.triptune.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "saved_trips")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SavedTrip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "destination_id", nullable = false)
    private Destination destination;

    @Column(nullable = false)
    private String mood;

    @Column(nullable = false)
    private String budget;

    @ElementCollection
    @CollectionTable(name = "saved_trip_travel_types", joinColumns = @JoinColumn(name = "saved_trip_id"))
    @Column(name = "travel_type")
    private List<String> travelTypes;

    @Column(nullable = false)
    private Integer people;

    @Column(nullable = false)
    private Integer duration; // in days

    @Column(name = "saved_at")
    private LocalDateTime savedAt;

    @Column(name = "reason", length = 1000)
    private String reason; // explanation for recommendation

    @PrePersist
    protected void onCreate() {
        savedAt = LocalDateTime.now();
    }
}