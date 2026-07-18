package com.example.service.impl;

import com.example.dto.request.ComplaintRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.ComplaintResponse;
import com.example.entity.Complaint;
import com.example.entity.Student;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.ComplaintRepository;
import com.example.repository.StudentRepository;
import com.example.service.ComplaintService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final StudentRepository studentRepository;

    @Override
    @Transactional
    public ComplaintResponse createComplaint(ComplaintRequest request) {
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + request.getStudentId()));

        Complaint complaint = Complaint.builder()
                .student(student)
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .priority(request.getPriority())
                .status(Complaint.ComplaintStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        complaint = complaintRepository.save(complaint);
        log.info("Complaint created with ID: {}", complaint.getId());

        return convertToResponse(complaint);
    }

    @Override
    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintById(Long id) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with id: " + id));
        return convertToResponse(complaint);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ComplaintResponse> getStudentComplaints(Long studentId, Pageable pageable) {
        return complaintRepository.findByStudentId(studentId, pageable)
                .map(this::convertToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ComplaintResponse> getActiveComplaints(Pageable pageable) {
        return complaintRepository.findByStatusNot(Complaint.ComplaintStatus.RESOLVED, pageable)
                .map(this::convertToResponse);
    }

    @Override
    @Transactional
    public ComplaintResponse updateComplaint(Long id, ComplaintRequest request) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with id: " + id));

        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setPriority(request.getPriority());

        complaint = complaintRepository.save(complaint);
        log.info("Complaint updated with ID: {}", complaint.getId());

        return convertToResponse(complaint);
    }

    @Override
    @Transactional
    public ComplaintResponse resolveComplaint(Long id, String resolution) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with id: " + id));

        complaint.setStatus(Complaint.ComplaintStatus.RESOLVED);
        complaint.setResolution(resolution);
        complaint.setResolvedAt(LocalDateTime.now());

        complaint = complaintRepository.save(complaint);
        log.info("Complaint resolved with ID: {}", complaint.getId());

        return convertToResponse(complaint);
    }

    @Override
    @Transactional
    public ApiResponse deleteComplaint(Long id) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with id: " + id));

        complaint.setStatus(Complaint.ComplaintStatus.CANCELLED);
        complaintRepository.save(complaint);

        log.info("Complaint deleted with ID: {}", id);
        return ApiResponse.builder()
                .success(true)
                .message("Complaint removed successfully")
                .build();
    }

    private ComplaintResponse convertToResponse(Complaint complaint) {
        return ComplaintResponse.builder()
                .id(complaint.getId())
                .studentId(complaint.getStudent().getId())
                .studentName(complaint.getStudent().getFullName())
                .title(complaint.getTitle())
                .description(complaint.getDescription())
                .category(complaint.getCategory())
                .priority(complaint.getPriority())
                .status(complaint.getStatus())
                .resolution(complaint.getResolution())
                .createdAt(complaint.getCreatedAt())
                .resolvedAt(complaint.getResolvedAt())
                .build();
    }
}