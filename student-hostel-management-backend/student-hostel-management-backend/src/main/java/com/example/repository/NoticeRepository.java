package com.example.repository;

import com.example.entity.Notice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NoticeRepository extends JpaRepository<Notice, Long> {
    @Query("SELECT n FROM Notice n WHERE n.isActive = true AND (n.startDate IS NULL OR n.startDate <= :now) AND (n.endDate IS NULL OR n.endDate >= :now)")
    List<Notice> findActiveNotices(@Param("now") LocalDateTime now);

    @Query("SELECT n FROM Notice n WHERE n.isPinned = true AND n.isActive = true")
    List<Notice> findPinnedNotices();

    @Query("SELECT n FROM Notice n WHERE n.priority = 'URGENT' AND n.isActive = true")
    List<Notice> findUrgentNotices();

    List<Notice> findByCreatedBy_Id(Long userId);
}