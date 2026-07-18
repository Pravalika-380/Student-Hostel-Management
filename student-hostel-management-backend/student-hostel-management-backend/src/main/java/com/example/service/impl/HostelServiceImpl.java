package com.example.service.impl;

import com.example.dto.request.HostelRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.HostelResponse;
import com.example.entity.Hostel;
import com.example.repository.HostelRepository;
import com.example.service.HostelService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class HostelServiceImpl implements HostelService {

    private final HostelRepository hostelRepository;

    public HostelServiceImpl(HostelRepository hostelRepository) {
        this.hostelRepository = hostelRepository;
    }

    @Override
    public HostelResponse createHostel(HostelRequest request) {
        Hostel hostel = mapToEntity(request);
        Hostel saved = hostelRepository.save(hostel);
        return mapToResponse(saved);
    }

    @Override
    public HostelResponse getHostelById(Long id) {
        Hostel hostel = hostelRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Hostel not found with id: " + id));
        return mapToResponse(hostel);
    }

    @Override
    public Page<HostelResponse> getAllHostels(Pageable pageable) {
        Page<Hostel> page = hostelRepository.findAll(pageable);
        List<HostelResponse> content = page.getContent().stream().map(this::mapToResponse).collect(Collectors.toList());
        return new PageImpl<>(content, pageable, page.getTotalElements());
    }

    @Override
    public HostelResponse updateHostel(Long id, HostelRequest request) {
        Hostel hostel = hostelRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Hostel not found with id: " + id));

        hostel.setName(request.getName());
        hostel.setDescription(request.getDescription());
        hostel.setAddress(request.getAddress());
        hostel.setCity(request.getCity());
        hostel.setPhoneNumber(request.getPhoneNumber());
        hostel.setEmail(request.getEmail());
        hostel.setHostelType(request.getHostelType());
        hostel.setTotalRooms(request.getTotalRooms());
        hostel.setTotalBeds(request.getTotalBeds());
        hostel.setAvailableRooms(request.getAvailableRooms());
        hostel.setAvailableBeds(request.getAvailableBeds());
        hostel.setAmenities(request.getAmenities());
        hostel.setRules(request.getRules());
        hostel.setContactPerson(request.getContactPerson());
        hostel.setContactNumber(request.getContactNumber());
        hostel.setActive(request.getIsActive() != null ? request.getIsActive() : hostel.getActive());

        Hostel updated = hostelRepository.save(hostel);
        return mapToResponse(updated);
    }

    @Override
    public ApiResponse deleteHostel(Long id) {
        Hostel hostel = hostelRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Hostel not found with id: " + id));
        hostelRepository.delete(hostel);
        return new ApiResponse(true, "Hostel deleted successfully");
    }

    private Hostel mapToEntity(HostelRequest request) {
        Hostel hostel = new Hostel();
        hostel.setName(request.getName());
        hostel.setDescription(request.getDescription());
        hostel.setAddress(request.getAddress());
        hostel.setCity(request.getCity());
        hostel.setPhoneNumber(request.getPhoneNumber());
        hostel.setEmail(request.getEmail());
        hostel.setHostelType(request.getHostelType());
        hostel.setTotalRooms(request.getTotalRooms());
        hostel.setTotalBeds(request.getTotalBeds());
        hostel.setAvailableRooms(request.getAvailableRooms());
        hostel.setAvailableBeds(request.getAvailableBeds());
        hostel.setAmenities(request.getAmenities());
        hostel.setRules(request.getRules());
        hostel.setContactPerson(request.getContactPerson());
        hostel.setContactNumber(request.getContactNumber());
        hostel.setActive(request.getIsActive() != null ? request.getIsActive() : true);
        hostel.setCreatedAt(LocalDateTime.now());
        hostel.setUpdatedAt(LocalDateTime.now());
        return hostel;
    }

    private HostelResponse mapToResponse(Hostel hostel) {
        HostelResponse response = new HostelResponse();
        response.setId(hostel.getId());
        response.setName(hostel.getName());
        response.setAddress(hostel.getAddress());
        response.setCity(hostel.getCity());
        response.setPhoneNumber(hostel.getPhoneNumber());
        response.setEmail(hostel.getEmail());
        response.setDescription(hostel.getDescription());
        response.setHostelType(hostel.getHostelType());
        response.setTotalRooms(hostel.getTotalRooms());
        response.setTotalBeds(hostel.getTotalBeds());
        response.setAvailableRooms(hostel.getAvailableRooms());
        response.setAvailableBeds(hostel.getAvailableBeds());
        response.setAmenities(hostel.getAmenities());
        response.setRules(hostel.getRules());
        response.setContactPerson(hostel.getContactPerson());
        response.setContactNumber(hostel.getContactNumber());
        response.setIsActive(hostel.getActive());
        response.setCreatedAt(hostel.getCreatedAt());
        response.setUpdatedAt(hostel.getUpdatedAt());
        return response;
    }
}
