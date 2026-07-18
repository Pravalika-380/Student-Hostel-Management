package com.example.service;

import com.example.dto.request.AttendanceRequest;
import com.example.dto.response.AttendanceResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;

public interface AttendanceService {
    
    AttendanceResponse markAttendance(AttendanceRequest request);

    Page<AttendanceResponse> getStudentAttendance(Long studentId, LocalDate startDate, LocalDate endDate, Pageable pageable);

    Page<AttendanceResponse> getTodayAttendance(Pageable pageable);

    Page<AttendanceResponse> getAbsentStudents(LocalDate date, Pageable pageable);

    AttendanceResponse updateAttendance(Long id, AttendanceRequest request);
}
