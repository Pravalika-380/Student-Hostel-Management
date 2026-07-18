package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "students")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class Student {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(length = 50, unique = true, nullable = false)
    private String studentId;
    
    @Column(length = 100, nullable = false)
    private String fullName;
    
    @Column(length = 100, nullable = false)
    private String email;
    
    @Column(length = 15)
    private String phoneNumber;
    
    @Column(length = 100)
    private String permanentAddress;
    
    @Column(length = 100)
    private String currentAddress;
    
    private LocalDate dateOfBirth;
    
    @Column(length = 10)
    private String gender;
    
    @Column(length = 50)
    private String nationality;
    
    @Column(length = 50)
    private String emergencyContactName;
    
    @Column(length = 15)
    private String emergencyContactPhone;
    
    @Column(columnDefinition = "TEXT")
    private String medicalInformation;
    
    @Column(length = 100)
    private String parentName;
    
    @Column(length = 15)
    private String parentPhone;
    
    @Column(length = 100)
    private String parentEmail;
    
    private LocalDate admissionDate;
    private LocalDate expectedGraduationDate;
    
    @Enumerated(EnumType.STRING)
    private StudentStatus status = StudentStatus.ACTIVE;
    
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    @OneToOne(mappedBy = "student", cascade = CascadeType.ALL)
    private RoomAllocation currentAllocation;
    
    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum StudentStatus {
        ACTIVE, INACTIVE, GRADUATED, WITHDRAWN, SUSPENDED
    }
}