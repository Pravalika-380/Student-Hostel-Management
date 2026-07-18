package com.example.service;

import java.time.LocalDate;

public interface ReportService {
    byte[] generateStudentReport(LocalDate startDate, LocalDate endDate, String format);
    byte[] generateFeeReport(LocalDate startDate, LocalDate endDate, String format);
    byte[] generateAttendanceReport(LocalDate startDate, LocalDate endDate, String format);
    byte[] generateComplaintReport(LocalDate startDate, LocalDate endDate, String format);
}