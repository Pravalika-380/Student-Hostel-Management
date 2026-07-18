package com.example.repository;

import com.example.entity.Staff;
import com.example.entity.Staff.StaffStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StaffRepository extends JpaRepository<Staff, Long> {
    List<Staff> findByHostelId(Long hostelId);

    @Query("SELECT s FROM Staff s WHERE s.status = :status")
    List<Staff> findByStatus(@Param("status") StaffStatus status);

    @Query("SELECT s FROM Staff s WHERE s.department = :department")
    List<Staff> findByDepartment(@Param("department") String department);

    @Query("SELECT s FROM Staff s WHERE s.user.id = :userId")
    Staff findByUserId(@Param("userId") Long userId);
}