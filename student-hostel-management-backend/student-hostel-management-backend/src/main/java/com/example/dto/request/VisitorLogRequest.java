package com.example.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class VisitorLogRequest {
    @NotNull(message = "Visitor ID is required")
    private Long visitorId;

    @NotNull(message = "Hostel ID is required")
    private Long hostelId;

    @NotBlank(message = "Purpose of visit is required")
    private String purposeOfVisit;

    private String meetingWith;
    private String meetingWithRole;
    private String remarks;
}