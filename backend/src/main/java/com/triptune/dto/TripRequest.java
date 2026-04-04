package com.triptune.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import java.util.List;

@Data
public class TripRequest {
    @NotBlank(message = "Mood is required")
    @Pattern(regexp = "^(relaxed|adventure|cultural|foodie|nature)$",
             message = "Mood must be one of: relaxed, adventure, cultural, foodie, nature")
    private String mood;

    @NotBlank(message = "Budget is required")
    @Pattern(regexp = "^(low|medium|high)$",
             message = "Budget must be one of: low, medium, high")
    private String budget;

    @NotEmpty(message = "At least one travel type is required")
    private List<@Pattern(regexp = "^(family|friends|couple|solo|colleagues|siblings)$",
                          message = "Travel type must be one of: family, friends, couple, solo, colleagues, siblings")
                  String> travelType;

    @NotNull(message = "Number of people is required")
    @Min(value = 1, message = "Number of people must be at least 1")
    @Max(value = 20, message = "Number of people cannot exceed 20")
    private Integer peopleCount;

    @NotNull(message = "Duration is required")
    @Min(value = 1, message = "Duration must be at least 1 day")
    @Max(value = 14, message = "Duration cannot exceed 14 days")
    private Integer duration;
}