package com.triptune.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DayDTO {
    private Integer day;
    private String title;
    private List<ActivityDTO> activities;
}