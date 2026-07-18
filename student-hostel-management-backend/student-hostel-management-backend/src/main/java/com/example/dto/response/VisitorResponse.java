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
public class VisitorResponse {
    private Long id;
    private String fullName;
    private String phoneNumber;
    private String email;
    private String idNumber;
    private String address;
    private String relationship;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}