package com.example.service.impl;

import com.example.dto.request.StaffRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.StaffResponse;
import com.example.entity.Hostel;
import com.example.entity.Role;
import com.example.entity.Staff;
import com.example.entity.User;
import com.example.enums.RoleType;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.HostelRepository;
import com.example.repository.RoleRepository;
import com.example.repository.StaffRepository;
import com.example.repository.UserRepository;
import com.example.service.StaffService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class StaffServiceImpl implements StaffService {

    private final StaffRepository staffRepository;
    private final HostelRepository hostelRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public StaffResponse createStaff(StaffRequest request) {
        // Validate email uniqueness
        if (staffRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Staff with email " + request.getEmail() + " already exists");
        }

        // FIX: Add null check for employeeId before accessing
        if (request.getEmployeeId() != null && staffRepository.existsByEmployeeId(request.getEmployeeId())) {
            throw new BadRequestException("Staff with employee ID " + request.getEmployeeId() + " already exists");
        }

        // Get hostel
        Hostel hostel = hostelRepository.findById(request.getHostelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hostel", "id", request.getHostelId()));

        // Create or get user
        User user = null;
        if (request.getUserId() != null) {
            user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", request.getUserId()));
        } else {
            // Create new user account for staff
            user = createUserAccount(request);
        }

        // Create staff
        Staff staff = Staff.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .position(request.getPosition())
                .department(request.getDepartment())
                .address(request.getAddress())
                .employeeId(request.getEmployeeId())
                .hireDate(LocalDateTime.now())
                .status(Staff.StaffStatus.ACTIVE)
                .notes(request.getNotes())
                .hostel(hostel)
                .user(user)
                .build();

        staff = staffRepository.save(staff);
        log.info("Staff created with ID: {}, Employee ID: {}", staff.getId(), staff.getEmployeeId());

        return convertToResponse(staff);
    }

    private User createUserAccount(StaffRequest request) {
        // Check if username exists
        String username = request.getEmail().split("@")[0];
        int counter = 1;
        while (userRepository.existsByUsername(username)) {
            username = request.getEmail().split("@")[0] + counter;
            counter++;
        }

        User user = User.builder()
                .username(username)
                .email(request.getEmail())
                .password(passwordEncoder.encode("staff123")) // Default password
                .fullName(request.getFullName())
                .phoneNumber(request.getPhoneNumber())
                .enabled(true)
                .accountNonLocked(true)
                .build();

        // Assign staff role
        Set<Role> roles = new HashSet<>();
        Role staffRole = roleRepository.findByName(RoleType.ROLE_STAFF)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: ROLE_STAFF"));
        roles.add(staffRole);
        user.setRoles(roles);

        return userRepository.save(user);
    }

    @Override
    public StaffResponse getStaffById(Long id) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "id", id));
        return convertToResponse(staff);
    }

    @Override
    public StaffResponse getStaffByEmail(String email) {
        Staff staff = staffRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "email", email));
        return convertToResponse(staff);
    }

    @Override
    public StaffResponse getStaffByEmployeeId(String employeeId) {
        Staff staff = staffRepository.findByEmployeeId(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "employeeId", employeeId));
        return convertToResponse(staff);
    }

    @Override
    public Page<StaffResponse> getAllStaff(Pageable pageable) {
        return staffRepository.findAll(pageable).map(this::convertToResponse);
    }

    @Override
    public Page<StaffResponse> getStaffByHostel(Long hostelId, Pageable pageable) {
        if (!hostelRepository.existsById(hostelId)) {
            throw new ResourceNotFoundException("Hostel", "id", hostelId);
        }
        return staffRepository.findByHostelId(hostelId, pageable).map(this::convertToResponse);
    }

    @Override
    public Page<StaffResponse> getStaffByHostelAndStatus(Long hostelId, String status, Pageable pageable) {
        Staff.StaffStatus staffStatus;
        try {
            staffStatus = Staff.StaffStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid staff status: " + status);
        }
        return staffRepository.findByHostelIdAndStatus(hostelId, staffStatus, pageable).map(this::convertToResponse);
    }

    @Override
    public Page<StaffResponse> getStaffByDepartment(String department, Pageable pageable) {
        return staffRepository.findByDepartment(department, pageable).map(this::convertToResponse);
    }

    @Override
    public Page<StaffResponse> searchStaff(String keyword, Pageable pageable) {
        return staffRepository.searchStaff(keyword, pageable).map(this::convertToResponse);
    }

    @Override
    @Transactional
    public StaffResponse updateStaff(Long id, StaffRequest request) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "id", id));

        if (!staff.getEmail().equals(request.getEmail()) && staffRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email " + request.getEmail() + " is already taken");
        }

        staff.setFullName(request.getFullName());
        staff.setEmail(request.getEmail());
        staff.setPhoneNumber(request.getPhoneNumber());
        staff.setPosition(request.getPosition());
        staff.setDepartment(request.getDepartment());
        staff.setAddress(request.getAddress());
        staff.setNotes(request.getNotes());

        // FIX: guard against a null hostelId in the request before dereferencing
        if (request.getHostelId() != null
                && !staff.getHostel().getId().equals(request.getHostelId())) {
            Hostel hostel = hostelRepository.findById(request.getHostelId())
                    .orElseThrow(() -> new ResourceNotFoundException("Hostel", "id", request.getHostelId()));
            staff.setHostel(hostel);
        }

        if (staff.getUser() != null) {
            User user = staff.getUser();
            user.setFullName(request.getFullName());
            user.setPhoneNumber(request.getPhoneNumber());
            if (!user.getEmail().equals(request.getEmail())) {
                user.setEmail(request.getEmail());
            }
            userRepository.save(user);
        }

        staff = staffRepository.save(staff);
        log.info("Staff updated with ID: {}", staff.getId());

        return convertToResponse(staff);
    }

    @Override
    @Transactional
    public StaffResponse updateStaffStatus(Long id, String status) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "id", id));

        Staff.StaffStatus newStatus;
        try {
            newStatus = Staff.StaffStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid staff status: " + status);
        }

        staff.setStatus(newStatus);

        if (staff.getUser() != null) {
            User user = staff.getUser();
            user.setEnabled(newStatus == Staff.StaffStatus.ACTIVE);
            user.setAccountNonLocked(newStatus != Staff.StaffStatus.TERMINATED);
            userRepository.save(user);
        }

        staff = staffRepository.save(staff);
        log.info("Staff status updated for ID: {} to {}", staff.getId(), newStatus);

        return convertToResponse(staff);
    }

    @Override
    @Transactional
    public StaffResponse assignHostel(Long staffId, Long hostelId) {
        Staff staff = staffRepository.findById(staffId)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "id", staffId));

        Hostel hostel = hostelRepository.findById(hostelId)
                .orElseThrow(() -> new ResourceNotFoundException("Hostel", "id", hostelId));

        staff.setHostel(hostel);
        staff = staffRepository.save(staff);
        log.info("Staff {} assigned to hostel: {}", staffId, hostelId);

        return convertToResponse(staff);
    }

    // REMOVED DUPLICATE activateStaff METHOD - Only one version should exist
    // The method below is the only one that should remain
    @Override
    @Transactional
    public StaffResponse activateStaff(Long id) {
        return updateStaffStatus(id, "ACTIVE");
    }

    @Override
    @Transactional
    public StaffResponse deactivateStaff(Long id) {
        return updateStaffStatus(id, "INACTIVE");
    }

    @Override
    @Transactional
    public ApiResponse deleteStaff(Long id) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff", "id", id));

        staff.setStatus(Staff.StaffStatus.TERMINATED);
        staffRepository.save(staff);

        if (staff.getUser() != null) {
            User user = staff.getUser();
            user.setEnabled(false);
            user.setAccountNonLocked(false);
            userRepository.save(user);
        }

        log.info("Staff deleted with ID: {}", id);
        return new ApiResponse(true, "Staff deleted successfully");
    }

    @Override
    public Long countActiveStaffByHostel(Long hostelId) {
        return staffRepository.countActiveStaffByHostel(hostelId);
    }

    @Override
    public List<String> getDistinctDepartments(Long hostelId) {
        return staffRepository.findDistinctDepartmentsByHostel(hostelId);
    }

    private StaffResponse convertToResponse(Staff staff) {
        return StaffResponse.builder()
                .id(staff.getId())
                .fullName(staff.getFullName())
                .email(staff.getEmail())
                .phoneNumber(staff.getPhoneNumber())
                .position(staff.getPosition())
                .department(staff.getDepartment())
                .address(staff.getAddress())
                .employeeId(staff.getEmployeeId())
                .hireDate(staff.getHireDate())
                .status(staff.getStatus().name())
                .notes(staff.getNotes())
                .profileImageUrl(staff.getProfileImageUrl())
                .hostelId(staff.getHostel().getId())
                .hostelName(staff.getHostel().getName())
                .userId(staff.getUser() != null ? staff.getUser().getId() : null)
                .username(staff.getUser() != null ? staff.getUser().getUsername() : null)
                .createdAt(staff.getCreatedAt())
                .updatedAt(staff.getUpdatedAt())
                .build();
    }
}