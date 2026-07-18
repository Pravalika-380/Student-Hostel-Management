package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VisitorLogResponse {
    private Long id;
    private LocalDateTime checkInTime;
    private LocalDateTime checkOutTime;
    private String purposeOfVisit;
    private String meetingWith;
    private String meetingWithRole;
    private String status;
    private String remarks;
    private Long visitorId;
    private String visitorName;
    private Long hostelId;
    private String hostelName;
    private Long checkedInBy;
    private String checkedInByName;
    private Long checkedOutBy;
    private String checkedOutByName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}