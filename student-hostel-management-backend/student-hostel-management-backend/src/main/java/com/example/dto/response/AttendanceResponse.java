package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceResponse {
    private Long id;
    private LocalDate date;
    private LocalTime checkInTime;
    private LocalTime checkOutTime;
    private String status;
    private Boolean isLate;
    private Integer lateMinutes;
    private String remarks;
    private Long studentId;
    private String studentName;
    private String studentIdNumber;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}