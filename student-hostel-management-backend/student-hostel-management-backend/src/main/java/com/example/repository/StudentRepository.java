package com.example.repository;

import com.example.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByStudentId(String studentId);
    Optional<Student> findByEmail(String email);

    @Query("SELECT s FROM Student s WHERE s.fullName LIKE %:keyword% OR s.studentId LIKE %:keyword% OR s.email LIKE %:keyword%")
    List<Student> searchStudents(@Param("keyword") String keyword);

    @Query("SELECT s FROM Student s WHERE s.status = :status")
    List<Student> findByStatus(@Param("status") Student.StudentStatus status);

    @Query("SELECT s FROM Student s WHERE s.room IS NULL")
    List<Student> findUnallocatedStudents();
}