package com.example.repository;

import com.example.entity.Hostel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HostelRepository extends JpaRepository<Hostel, Long> {
    List<Hostel> findByActive(Boolean active);

    @Query("SELECT h FROM Hostel h WHERE h.city = :city")
    List<Hostel> findByCity(@Param("city") String city);

    @Query("SELECT COUNT(s) FROM Hostel h JOIN h.floors f JOIN f.rooms r JOIN r.students s WHERE h.id = :hostelId")
    Long countStudentsByHostel(@Param("hostelId") Long hostelId);
}