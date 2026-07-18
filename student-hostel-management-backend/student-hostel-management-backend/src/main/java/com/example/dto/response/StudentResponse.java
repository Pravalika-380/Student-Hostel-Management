package com.example.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentResponse {
    private Long id;
    private String studentId;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String permanentAddress;
    private String currentAddress;
    private LocalDate dateOfBirth;
    private String gender;
    private String nationality;
    private String emergencyContactName;
    private String emergencyContactPhone;
    private String medicalInformation;
    private String parentName;
    private String parentPhone;
    private String parentEmail;
    private LocalDate admissionDate;
    private String status;
    private Long userId;
    private Long roomId;
    private String roomNumber;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}