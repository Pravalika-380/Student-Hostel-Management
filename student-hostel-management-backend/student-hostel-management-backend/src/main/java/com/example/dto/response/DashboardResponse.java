package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {
    // Admin/Warden Stats
    private Long totalStudents;
    private Long totalHostels;
    private Long totalRooms;
    private Long availableRooms;
    private Double occupancyRate;
    private Long pendingFees;
    private Long todayPresent;
    private Long todayAbsent;
    private Long pendingComplaints;

    // Student Stats
    private Long activeLeaves;
    private Long openComplaints;
    private Double attendancePercentage;
}