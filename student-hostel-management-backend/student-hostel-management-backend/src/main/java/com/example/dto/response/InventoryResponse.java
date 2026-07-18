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
public class InventoryResponse {
    private Long id;
    private String itemName;
    private String category;
    private String subCategory;
    private String description;
    private Integer quantity;
    private Integer minimumQuantity;
    private Integer reorderLevel;
    private BigDecimal unitPrice;
    private String unit;
    private String supplier;
    private String supplierPhone;
    private String location;
    private String status;
    private Long hostelId;
    private String hostelName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}