package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "rooms")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Room {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(length = 20, nullable = false)
    private String roomNumber;
    
    @Column(length = 50)
    private String roomType; // SINGLE, DOUBLE, TRIPLE, DORMITORY
    
    private Integer capacity;
    private Integer occupied;
    private Double rentAmount;
    private Double depositAmount;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private Boolean hasAttachedBathroom = false;
    private Boolean hasBalcony = false;
    private Boolean hasAC = false;
    private Boolean isFurnished = false;
    private Boolean isAvailable = true;
    
    @Enumerated(EnumType.STRING)
    private RoomStatus status = RoomStatus.AVAILABLE;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "floor_id", nullable = false)
    private Floor floor;
    
    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Bed> beds = new ArrayList<>();
    
    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL)
    private List<RoomAllocation> allocations = new ArrayList<>();
    
    public enum RoomStatus {
        AVAILABLE, PARTIALLY_OCCUPIED, FULLY_OCCUPIED, MAINTENANCE
    }
}