package com.example.repository;

import com.example.entity.Complaint;
import com.example.enums.ComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByStudentId(Long studentId);

    @Query("SELECT c FROM Complaint c WHERE c.status = :status")
    List<Complaint> findByStatus(@Param("status") ComplaintStatus status);

    @Query("SELECT c FROM Complaint c WHERE c.status IN ('PENDING', 'IN_PROGRESS')")
    List<Complaint> findActiveComplaints();

    @Query("SELECT c FROM Complaint c WHERE c.assignedTo.id = :staffId")
    List<Complaint> findByAssignedTo(@Param("staffId") Long staffId);
}