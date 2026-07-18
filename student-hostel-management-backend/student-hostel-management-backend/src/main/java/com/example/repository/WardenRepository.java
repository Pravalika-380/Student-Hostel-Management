package com.example.repository;

import com.example.entity.Warden;
import com.example.entity.Warden.WardenStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WardenRepository extends JpaRepository<Warden, Long> {
    List<Warden> findByHostelId(Long hostelId);

    @Query("SELECT w FROM Warden w WHERE w.status = :status")
    List<Warden> findByStatus(@Param("status") WardenStatus status);

    @Query("SELECT w FROM Warden w WHERE w.user.id = :userId")
    Warden findByUserId(@Param("userId") Long userId);
}