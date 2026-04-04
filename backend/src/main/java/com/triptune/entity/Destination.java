package com.triptune.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Entity
@Table(name = "destinations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Destination {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String destinationId; // e.g., "rishikesh", "ooty"

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String country;

    @Column(length = 1000)
    private String description;

    private String imageUrl;

    @Column(nullable = false)
    private String mood; // relaxed, adventure, cultural, foodie, nature

    @Column(nullable = false)
    private String budget; // low, medium, high

    @ElementCollection
    @CollectionTable(name = "destination_travel_types", joinColumns = @JoinColumn(name = "destination_id"))
    @Column(name = "travel_type")
    private List<String> travelTypes; // family, friends, couple, solo, colleagues, siblings

    @Column(name = "eco_rating")
    private Integer ecoRating; // 1-10

    @Column(name = "cultural_rating")
    private Integer culturalRating; // 1-10

    @OneToMany(mappedBy = "destination", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Attraction> attractions;
}