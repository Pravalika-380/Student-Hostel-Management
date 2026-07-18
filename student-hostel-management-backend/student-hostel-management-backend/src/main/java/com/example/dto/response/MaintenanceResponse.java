package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MaintenanceResponse {
    private Long id;
    private String title;
    private String description;
    private String category;
    private String priority;
    private String status;
    private LocalDateTime scheduledDate;
    private LocalDateTime completedDate;
    private String resolutionNotes;
    private BigDecimal estimatedCost;
    private BigDecimal actualCost;
    private Long reportedBy;
    private String reportedByName;
    private Long assignedTo;
    private String assignedToName;
    private Long roomId;
    private String roomNumber;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}