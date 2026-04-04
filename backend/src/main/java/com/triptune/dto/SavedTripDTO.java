package com.triptune.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SavedTripDTO {
    private Long id;
    private String destinationName;
    private String mood;
    private String budget;
    private List<String> travelTypes;
    private Integer duration;
    private Integer people;
    private LocalDateTime savedAt;
    private String reason;
}