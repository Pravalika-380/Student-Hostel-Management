package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "inventory")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class Inventory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(length = 100, nullable = false)
    private String itemName;
    
    @Column(length = 50)
    private String category;
    
    @Column(length = 50)
    private String subCategory;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private Integer quantity;
    private Integer minimumQuantity;
    private Integer reorderLevel;
    
    @Column(columnDefinition = "DECIMAL(10,2)")
    private BigDecimal unitPrice;
    
    @Column(length = 50)
    private String unit;
    
    @Column(length = 100)
    private String supplier;
    
    @Column(length = 15)
    private String supplierPhone;
    
    @Column(columnDefinition = "TEXT")
    private String location;
    
    @Enumerated(EnumType.STRING)
    private Status status = Status.AVAILABLE;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hostel_id")
    private Hostel hostel;
    
    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum Status {
        AVAILABLE, LOW_STOCK, OUT_OF_STOCK, DISCONTINUED
    }
}