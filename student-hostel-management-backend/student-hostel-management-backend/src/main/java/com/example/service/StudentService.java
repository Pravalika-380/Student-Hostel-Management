package com.example.service;

import com.example.dto.request.StudentRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.StudentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentService {
    StudentResponse createStudent(StudentRequest request);
    StudentResponse getStudentById(Long id);
    Page<StudentResponse> getAllStudents(Pageable pageable);
    StudentResponse updateStudent(Long id, StudentRequest request);
    ApiResponse deleteStudent(Long id);
    Page<StudentResponse> searchStudents(String keyword, Pageable pageable);
    Page<StudentResponse> getUnallocatedStudents(Pageable pageable);
}