package com.example.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class InventoryRequest {
    @NotBlank(message = "Item name is required")
    private String itemName;

    private String category;
    private String subCategory;
    private String description;

    @NotNull(message = "Quantity is required")
    @Min(value = 0, message = "Quantity must be at least 0")
    private Integer quantity;

    @NotNull(message = "Minimum quantity is required")
    @Min(value = 0, message = "Minimum quantity must be at least 0")
    private Integer minimumQuantity;

    private Integer reorderLevel;
    private BigDecimal unitPrice;
    private String unit;
    private String supplier;
    private String supplierPhone;
    private String location;

    @NotNull(message = "Hostel ID is required")
    private Long hostelId;
}