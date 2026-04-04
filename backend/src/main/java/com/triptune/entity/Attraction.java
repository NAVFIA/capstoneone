package com.triptune.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "attractions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Attraction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private String timeSlot; // Morning, Afternoon, Evening

    @Column(nullable = false)
    private Integer duration; // in hours

    @Column(nullable = false)
    private Boolean eco; // true if eco-friendly

    @Column(nullable = false)
    private Boolean cultural; // true if cultural

    @Column(nullable = false)
    private String mood; // relaxed, adventure, cultural, foodie, nature

    @Column(nullable = false)
    private String budget; // low, medium, high

    @ElementCollection
    @CollectionTable(name = "attraction_travel_types", joinColumns = @JoinColumn(name = "attraction_id"))
    @Column(name = "travel_type")
    private List<String> travelTypes; // family, friends, couple, solo, colleagues, siblings

    @Column(name = "eco_score")
    private Integer ecoScore; // 1-10

    @Column(name = "cultural_score")
    private Integer culturalScore; // 1-10

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "destination_id", nullable = false)
    private Destination destination;
}