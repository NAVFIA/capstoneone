package com.triptune.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DestinationDTO {
    private String id;
    private String name;
    private String country;
    private String description;
    private String image;
    private Integer ecoRating;
    private Integer culturalRating;
}