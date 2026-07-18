package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoomResponse {
    private Long id;
    private String roomNumber;
    private String roomType;
    private Integer capacity;
    private Integer occupied;
    private BigDecimal rentAmount;
    private BigDecimal depositAmount;
    private String description;
    private Boolean hasAttachedBathroom;
    private Boolean hasBalcony;
    private Boolean hasAC;
    private Boolean isFurnished;
    private Boolean isAvailable;
    private String status;
    private Long hostelId;
    private String hostelName;
    private List<StudentResponse> students;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}