package com.example.repository;

import com.example.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByHostelId(Long hostelId);

    @Query("SELECT r FROM Room r WHERE r.hostel.id = :hostelId AND r.isAvailable = true")
    List<Room> findAvailableRoomsByHostel(@Param("hostelId") Long hostelId);

    @Query("SELECT r FROM Room r WHERE r.capacity > r.occupied AND r.isAvailable = true")
    List<Room> findRoomsWithAvailability();

    @Query("SELECT COUNT(r) FROM Room r WHERE r.hostel.id = :hostelId")
    Long countRoomsByHostel(@Param("hostelId") Long hostelId);
}