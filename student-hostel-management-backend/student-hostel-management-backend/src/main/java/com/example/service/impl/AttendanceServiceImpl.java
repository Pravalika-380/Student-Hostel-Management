package com.example.service.impl;

import com.example.dto.request.AttendanceRequest;
import com.example.dto.response.AttendanceResponse;
import com.example.service.AttendanceService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service // Tells Spring to create this component so it can be injected into the controller
public class AttendanceServiceImpl implements AttendanceService {

    @Override
    @Transactional
    public AttendanceResponse markAttendance(AttendanceRequest request) {
        // TODO: Add your business logic to save attendance here
        return new AttendanceResponse();
    }

    @Override
    @Transactional(readOnly = true)
    public Page<AttendanceResponse> getStudentAttendance(Long studentId, LocalDate startDate, LocalDate endDate, Pageable pageable) {
        // TODO: Add database query here
        return Page.empty();
    }

    @Override
    @Transactional(readOnly = true)
    public Page<AttendanceResponse> getTodayAttendance(Pageable pageable) {
        // TODO: Add database query here
        return Page.empty();
    }

    @Override
    @Transactional(readOnly = true)
    public Page<AttendanceResponse> getAbsentStudents(LocalDate date, Pageable pageable) {
        // TODO: Add database query here
        return Page.empty();
    }

    @Override
    @Transactional
    public AttendanceResponse updateAttendance(Long id, AttendanceRequest request) {
        // TODO: Add your update logic here
        return new AttendanceResponse();
    }
}
