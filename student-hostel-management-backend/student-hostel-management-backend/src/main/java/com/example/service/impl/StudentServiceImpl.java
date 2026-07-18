package com.example.service.impl;

import com.example.dto.request.StudentRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.StudentResponse;
import com.example.entity.Role;
import com.example.entity.Student;
import com.example.entity.User;
import com.example.enums.RoleType;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.RoleRepository;
import com.example.repository.StudentRepository;
import com.example.repository.UserRepository;
import com.example.service.StudentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        if (studentRepository.findByStudentId(request.getStudentId()).isPresent()) {
            throw new RuntimeException("Student ID already exists");
        }

        if (studentRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // Create user account for student
        User user = new User();
        user.setUsername(request.getStudentId());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getStudentId()));
        user.setFullName(request.getFullName());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setEnabled(true);
        user.setAccountNonLocked(true);

        Set<Role> roles = new HashSet<>();
        Role studentRole = roleRepository.findByName(RoleType.ROLE_STUDENT)
                .orElseThrow(() -> new RuntimeException("Student role not found"));
        roles.add(studentRole);
        user.setRoles(roles);
        user = userRepository.save(user);

        // Create student
        Student student = Student.builder()
                .studentId(request.getStudentId())
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .permanentAddress(request.getPermanentAddress())
                .currentAddress(request.getCurrentAddress())
                .dateOfBirth(request.getDateOfBirth())
                .gender(request.getGender())
                .nationality(request.getNationality())
                .emergencyContactName(request.getEmergencyContactName())
                .emergencyContactPhone(request.getEmergencyContactPhone())
                .medicalInformation(request.getMedicalInformation())
                .parentName(request.getParentName())
                .parentPhone(request.getParentPhone())
                .parentEmail(request.getParentEmail())
                .admissionDate(request.getAdmissionDate())
                .status(Student.StudentStatus.ACTIVE)
                .user(user)
                .build();

        student = studentRepository.save(student);
        log.info("Student created with ID: {}", student.getStudentId());

        return convertToResponse(student);
    }

    @Override
    public StudentResponse getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
        return convertToResponse(student);
    }

    @Override
    public Page<StudentResponse> getAllStudents(Pageable pageable) {
        return studentRepository.findAll(pageable).map(this::convertToResponse);
    }

    @Override
    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        student.setFullName(request.getFullName());
        student.setPhoneNumber(request.getPhoneNumber());
        student.setPermanentAddress(request.getPermanentAddress());
        student.setCurrentAddress(request.getCurrentAddress());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setGender(request.getGender());
        student.setNationality(request.getNationality());
        student.setEmergencyContactName(request.getEmergencyContactName());
        student.setEmergencyContactPhone(request.getEmergencyContactPhone());
        student.setMedicalInformation(request.getMedicalInformation());
        student.setParentName(request.getParentName());
        student.setParentPhone(request.getParentPhone());
        student.setParentEmail(request.getParentEmail());
        student.setAdmissionDate(request.getAdmissionDate());

        student = studentRepository.save(student);
        log.info("Student updated with ID: {}", student.getStudentId());

        return convertToResponse(student);
    }

    @Override
    @Transactional
    public ApiResponse deleteStudent(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        student.setStatus(Student.StudentStatus.WITHDRAWN);
        studentRepository.save(student);

        User user = student.getUser();
        if (user != null) {
            user.setEnabled(false);
            userRepository.save(user);
        }

        log.info("Student deleted with ID: {}", student.getStudentId());
        return new ApiResponse(true, "Student deleted successfully");
    }

    @Override
    public Page<StudentResponse> searchStudents(String keyword, Pageable pageable) {
        return studentRepository.searchStudents(keyword, pageable).map(this::convertToResponse);
    }

    @Override
    public Page<StudentResponse> getUnallocatedStudents(Pageable pageable) {
        return studentRepository.findUnallocatedStudents(pageable).map(this::convertToResponse);
    }

    private StudentResponse convertToResponse(Student student) {
        // FIX: Include room and hostel information if available
        Long roomId = student.getRoom() != null ? student.getRoom().getId() : null;
        String roomNumber = student.getRoom() != null ? student.getRoom().getRoomNumber() : null;
        Long hostelId = student.getRoom() != null && student.getRoom().getHostel() != null 
                ? student.getRoom().getHostel().getId() : null;
        String hostelName = student.getRoom() != null && student.getRoom().getHostel() != null 
                ? student.getRoom().getHostel().getName() : null;

        return StudentResponse.builder()
                .id(student.getId())
                .studentId(student.getStudentId())
                .fullName(student.getFullName())
                .email(student.getEmail())
                .phoneNumber(student.getPhoneNumber())
                .permanentAddress(student.getPermanentAddress())
                .currentAddress(student.getCurrentAddress())
                .dateOfBirth(student.getDateOfBirth())
                .gender(student.getGender())
                .nationality(student.getNationality())
                .emergencyContactName(student.getEmergencyContactName())
                .emergencyContactPhone(student.getEmergencyContactPhone())
                .medicalInformation(student.getMedicalInformation())
                .parentName(student.getParentName())
                .parentPhone(student.getParentPhone())
                .parentEmail(student.getParentEmail())
                .admissionDate(student.getAdmissionDate())
                .status(student.getStatus().name())
                .userId(student.getUser() != null ? student.getUser().getId() : null)
                .roomId(roomId)
                .roomNumber(roomNumber)
                .hostelId(hostelId)
                .hostelName(hostelName)
                .createdAt(student.getCreatedAt())
                .updatedAt(student.getUpdatedAt())
                .build();
    }
}