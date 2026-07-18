package com.example.controller;

import com.example.dto.request.RoomRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.RoomResponse;
import com.example.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class RoomController {

    private final RoomService roomService;
    public RoomController(RoomService roomService) {
		this.roomService = roomService;
	}
		


    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<RoomResponse> createRoom(@Valid @RequestBody RoomRequest request) {
        return ResponseEntity.ok(roomService.createRoom(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<RoomResponse> getRoomById(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.getRoomById(id));
    }

    @GetMapping("/hostel/{hostelId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<RoomResponse>> getRoomsByHostel(@PathVariable Long hostelId, Pageable pageable) {
        return ResponseEntity.ok(roomService.getRoomsByHostel(hostelId, pageable));
    }

    @GetMapping("/available")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<RoomResponse>> getAvailableRooms(Pageable pageable) {
        return ResponseEntity.ok(roomService.getAvailableRooms(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<RoomResponse> updateRoom(@PathVariable Long id, @Valid @RequestBody RoomRequest request) {
        return ResponseEntity.ok(roomService.updateRoom(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<ApiResponse> deleteRoom(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.deleteRoom(id));
    }

    @PatchMapping("/{id}/allocate")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<RoomResponse> allocateRoom(@PathVariable Long id, @RequestParam Long studentId) {
        return ResponseEntity.ok(roomService.allocateRoom(id, studentId));
    }

    @PatchMapping("/{id}/vacate")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<RoomResponse> vacateRoom(@PathVariable Long id) {
        return ResponseEntity.ok(roomService.vacateRoom(id));
    }
}