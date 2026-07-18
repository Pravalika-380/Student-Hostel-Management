package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "beds")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Bed {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(length = 20, nullable = false)
    private String bedNumber;
    
    @Enumerated(EnumType.STRING)
    private BedType bedType = BedType.SINGLE;
    
    private Boolean isAvailable = true;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;
    
    @OneToOne(mappedBy = "bed")
    private RoomAllocation allocation;
    
    public enum BedType {
        SINGLE, DOUBLE, BUNK_UPPER, BUNK_LOWER
    }
}	