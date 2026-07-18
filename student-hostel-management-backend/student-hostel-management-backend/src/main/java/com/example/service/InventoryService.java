package com.example.service;

import com.example.dto.request.InventoryRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.InventoryResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface InventoryService {
    InventoryResponse createInventoryItem(InventoryRequest request);
    InventoryResponse getInventoryItemById(Long id);
    Page<InventoryResponse> getAllInventoryItems(Pageable pageable);
    Page<InventoryResponse> getLowStockItems(Pageable pageable);
    InventoryResponse updateInventoryItem(Long id, InventoryRequest request);
    InventoryResponse updateQuantity(Long id, Integer quantity);
    ApiResponse deleteInventoryItem(Long id);
}