package com.example.repository;

import com.example.entity.Fee;
import com.example.enums.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface FeeRepository extends JpaRepository<Fee, Long> {
    List<Fee> findByStudentId(Long studentId);

    @Query("SELECT f FROM Fee f WHERE f.status = :status")
    List<Fee> findByStatus(@Param("status") PaymentStatus status);

    @Query("SELECT f FROM Fee f WHERE f.student.id = :studentId AND f.status = 'UNPAID'")
    List<Fee> findUnpaidFeesByStudent(@Param("studentId") Long studentId);

    @Query("SELECT f FROM Fee f WHERE f.dueDate < :date AND f.status != 'PAID'")
    List<Fee> findOverdueFees(@Param("date") LocalDate date);
}