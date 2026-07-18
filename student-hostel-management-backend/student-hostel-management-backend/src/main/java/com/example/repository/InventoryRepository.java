package com.example.repository;

import com.example.entity.Inventory;
import com.example.entity.InventoryStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {
    List<Inventory> findByHostelId(Long hostelId);

    @Query("SELECT i FROM Inventory i WHERE i.quantity <= i.minimumQuantity")
    List<Inventory> findLowStockItems();

    @Query("SELECT i FROM Inventory i WHERE i.status = :status")
    List<Inventory> findByStatus(@Param("status") InventoryStatus status);

    @Query("SELECT i FROM Inventory i WHERE i.itemName LIKE %:keyword% OR i.category LIKE %:keyword%")
    List<Inventory> searchInventory(@Param("keyword") String keyword);
} // Remove any trailing plain text here!
