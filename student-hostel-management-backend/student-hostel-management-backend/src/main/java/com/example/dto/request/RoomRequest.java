package com.example.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class RoomRequest {
    @NotBlank(message = "Room number is required")
    private String roomNumber;

    @NotBlank(message = "Room type is required")
    private String roomType;

    @NotNull(message = "Capacity is required")
    @Min(value = 1, message = "Capacity must be at least 1")
    private Integer capacity;

    @NotNull(message = "Hostel ID is required")
    private Long hostelId;

    private BigDecimal rentAmount;
    private BigDecimal depositAmount;
    private String description;
    private Boolean hasAttachedBathroom = false;
    private Boolean hasBalcony = false;
    private Boolean hasAC = false;
    private Boolean isFurnished = false;
}