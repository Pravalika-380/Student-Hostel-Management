package com.example.repository;

import com.example.entity.LeaveRequest;
import com.example.enums.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface LeaveRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByStudentId(Long studentId);

    @Query("SELECT l FROM LeaveRequest l WHERE l.status = :status")
    List<LeaveRequest> findByStatus(@Param("status") LeaveStatus status);

    @Query("SELECT l FROM LeaveRequest l WHERE l.student.id = :studentId AND l.status = 'PENDING'")
    List<LeaveRequest> findPendingLeavesByStudent(@Param("studentId") Long studentId);

    @Query("SELECT l FROM LeaveRequest l WHERE l.startDate <= :date AND l.endDate >= :date")
    List<LeaveRequest> findActiveLeavesByDate(@Param("date") LocalDate date);
}