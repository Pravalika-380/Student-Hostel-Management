package com.example.service;

import com.example.dto.request.RoomRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.RoomResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface RoomService {
    RoomResponse createRoom(RoomRequest request);
    RoomResponse getRoomById(Long id);
    Page<RoomResponse> getAllRooms(Pageable pageable);
    Page<RoomResponse> getRoomsByHostel(Long hostelId, Pageable pageable);
    Page<RoomResponse> getAvailableRooms(Pageable pageable);
    RoomResponse updateRoom(Long id, RoomRequest request);
    ApiResponse deleteRoom(Long id);
    RoomResponse allocateRoom(Long roomId, Long studentId);
    RoomResponse vacateRoom(Long roomId);
}