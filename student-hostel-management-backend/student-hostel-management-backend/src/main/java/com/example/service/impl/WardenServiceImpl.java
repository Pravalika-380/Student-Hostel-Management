package com.example.service.impl;

import com.example.dto.request.WardenRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.WardenResponse;
import com.example.entity.Hostel;
import com.example.entity.Role;
import com.example.entity.User;
import com.example.entity.Warden;
import com.example.enums.RoleType;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.HostelRepository;
import com.example.repository.RoleRepository;
import com.example.repository.UserRepository;
import com.example.repository.WardenRepository;
import com.example.service.WardenService;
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
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class WardenServiceImpl implements WardenService {

    private final WardenRepository wardenRepository;
    private final HostelRepository hostelRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public WardenResponse createWarden(WardenRequest request) {
        if (wardenRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Warden with email " + request.getEmail() + " already exists");
        }

        if (request.getEmployeeId() != null && wardenRepository.existsByEmployeeId(request.getEmployeeId())) {
            throw new BadRequestException("Warden with employee ID " + request.getEmployeeId() + " already exists");
        }

        Hostel hostel = null;
        if (request.getHostelId() != null) {
            hostel = hostelRepository.findById(request.getHostelId())
                    .orElseThrow(() -> new ResourceNotFoundException("Hostel", "id", request.getHostelId()));
        }

        User user = null;
        if (request.getUserId() != null) {
            user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", request.getUserId()));
        } else {
            user = createUserAccount(request);
        }

        Warden warden = Warden.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .address(request.getAddress())
                .employeeId(request.getEmployeeId())
                .hireDate(LocalDateTime.now())
                .status(Warden.WardenStatus.ACTIVE)
                .notes(request.getNotes())
                .emergencyContactName(request.getEmergencyContactName())
                .emergencyContactPhone(request.getEmergencyContactPhone())
                .hostel(hostel)
                .user(user)
                .build();

        warden = wardenRepository.save(warden);
        log.info("Warden created with ID: {}, Employee ID: {}", warden.getId(), warden.getEmployeeId());

        return convertToResponse(warden);
    }

    private User createUserAccount(WardenRequest request) {
        String username = request.getEmail().split("@")[0];
        int counter = 1;
        while (userRepository.existsByUsername(username)) {
            username = request.getEmail().split("@")[0] + counter;
            counter++;
        }

        User user = User.builder()
                .username(username)
                .email(request.getEmail())
                .password(passwordEncoder.encode("warden123"))
                .fullName(request.getFullName())
                .phoneNumber(request.getPhoneNumber())
                .enabled(true)
                .accountNonLocked(true)
                .build();

        Set<Role> roles = new HashSet<>();
        Role wardenRole = roleRepository.findByName(RoleType.ROLE_WARDEN)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: ROLE_WARDEN"));
        roles.add(wardenRole);
        user.setRoles(roles);

        return userRepository.save(user);
    }

    @Override
    public WardenResponse getWardenById(Long id) {
        Warden warden = wardenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "id", id));
        return convertToResponse(warden);
    }

    @Override
    public WardenResponse getWardenByEmail(String email) {
        Warden warden = wardenRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "email", email));
        return convertToResponse(warden);
    }

    @Override
    public WardenResponse getWardenByEmployeeId(String employeeId) {
        Warden warden = wardenRepository.findByEmployeeId(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "employeeId", employeeId));
        return convertToResponse(warden);
    }

    @Override
    public Page<WardenResponse> getAllWardens(Pageable pageable) {
        return wardenRepository.findAll(pageable).map(this::convertToResponse);
    }

    @Override
    public Page<WardenResponse> getWardensByHostel(Long hostelId, Pageable pageable) {
        if (!hostelRepository.existsById(hostelId)) {
            throw new ResourceNotFoundException("Hostel", "id", hostelId);
        }
        return wardenRepository.findByHostelId(hostelId, pageable).map(this::convertToResponse);
    }

    @Override
    public Page<WardenResponse> getWardensByStatus(String status, Pageable pageable) {
        Warden.WardenStatus wardenStatus;
        try {
            wardenStatus = Warden.WardenStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid warden status: " + status);
        }
        return wardenRepository.findByStatus(wardenStatus, pageable).map(this::convertToResponse);
    }

    @Override
    public Page<WardenResponse> searchWardens(String keyword, Pageable pageable) {
        return wardenRepository.searchWardens(keyword, pageable).map(this::convertToResponse);
    }

    @Override
    @Transactional
    public WardenResponse updateWarden(Long id, WardenRequest request) {
        Warden warden = wardenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "id", id));

        if (!warden.getEmail().equals(request.getEmail()) && wardenRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email " + request.getEmail() + " is already taken");
        }

        warden.setFullName(request.getFullName());
        warden.setEmail(request.getEmail());
        warden.setPhoneNumber(request.getPhoneNumber());
        warden.setAddress(request.getAddress());
        warden.setNotes(request.getNotes());
        warden.setEmergencyContactName(request.getEmergencyContactName());
        warden.setEmergencyContactPhone(request.getEmergencyContactPhone());

        if (request.getHostelId() != null) {
            if (warden.getHostel() == null || !warden.getHostel().getId().equals(request.getHostelId())) {
                Hostel hostel = hostelRepository.findById(request.getHostelId())
                        .orElseThrow(() -> new ResourceNotFoundException("Hostel", "id", request.getHostelId()));
                warden.setHostel(hostel);
            }
        }

        if (warden.getUser() != null) {
            User user = warden.getUser();
            user.setFullName(request.getFullName());
            user.setPhoneNumber(request.getPhoneNumber());
            if (!user.getEmail().equals(request.getEmail())) {
                user.setEmail(request.getEmail());
            }
            userRepository.save(user);
        }

        warden = wardenRepository.save(warden);
        log.info("Warden updated with ID: {}", warden.getId());

        return convertToResponse(warden);
    }

    @Override
    @Transactional
    public WardenResponse updateWardenStatus(Long id, String status) {
        Warden warden = wardenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "id", id));

        Warden.WardenStatus newStatus;
        try {
            newStatus = Warden.WardenStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid warden status: " + status);
        }

        warden.setStatus(newStatus);
        
        if (warden.getUser() != null) {
            User user = warden.getUser();
            user.setEnabled(newStatus == Warden.WardenStatus.ACTIVE);
            user.setAccountNonLocked(newStatus != Warden.WardenStatus.TERMINATED);
            userRepository.save(user);
        }

        warden = wardenRepository.save(warden);
        log.info("Warden status updated for ID: {} to {}", warden.getId(), newStatus);

        return convertToResponse(warden);
    }

    @Override
    @Transactional
    public WardenResponse assignHostel(Long wardenId, Long hostelId) {
        Warden warden = wardenRepository.findById(wardenId)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "id", wardenId));

        Hostel hostel = hostelRepository.findById(hostelId)
                .orElseThrow(() -> new ResourceNotFoundException("Hostel", "id", hostelId));

        warden.setHostel(hostel);
        warden = wardenRepository.save(warden);
        log.info("Warden {} assigned to hostel: {}", wardenId, hostelId);

        return convertToResponse(warden);
    }

    @Override
    @Transactional
    public WardenResponse removeHostelAssignment(Long wardenId) {
        Warden warden = wardenRepository.findById(wardenId)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "id", wardenId));

        warden.setHostel(null);
        warden = wardenRepository.save(warden);
        log.info("Warden {} removed from hostel assignment", wardenId);

        return convertToResponse(warden);
    }

    @Override
    @Transactional
    public ApiResponse deleteWarden(Long id) {
        Warden warden = wardenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warden", "id", id));

        warden.setStatus(Warden.WardenStatus.TERMINATED);
        wardenRepository.save(warden);

        if (warden.getUser() != null) {
            User user = warden.getUser();
            user.setEnabled(false);
            user.setAccountNonLocked(false);
            userRepository.save(user);
        }

        log.info("Warden deleted with ID: {}", id);
        return new ApiResponse(true, "Warden deleted successfully");
    }

    @Override
    public Long countActiveWardensByHostel(Long hostelId) {
        return wardenRepository.countActiveWardensByHostel(hostelId);
    }

    @Override
    public List<WardenResponse> getUnassignedWardens() {
        return wardenRepository.findUnassignedWardens().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private WardenResponse convertToResponse(Warden warden) {
        return WardenResponse.builder()
                .id(warden.getId())
                .fullName(warden.getFullName())
                .email(warden.getEmail())
                .phoneNumber(warden.getPhoneNumber())
                .address(warden.getAddress())
                .employeeId(warden.getEmployeeId())
                .hireDate(warden.getHireDate())
                .status(warden.getStatus().name())
                .notes(warden.getNotes())
                .profileImageUrl(warden.getProfileImageUrl())
                .emergencyContactName(warden.getEmergencyContactName())
                .emergencyContactPhone(warden.getEmergencyContactPhone())
                .hostelId(warden.getHostel() != null ? warden.getHostel().getId() : null)
                .hostelName(warden.getHostel() != null ? warden.getHostel().getName() : null)
                .userId(warden.getUser() != null ? warden.getUser().getId() : null)
                .username(warden.getUser() != null ? warden.getUser().getUsername() : null)
                .createdAt(warden.getCreatedAt())
                .updatedAt(warden.getUpdatedAt())
                .build();
    }
}