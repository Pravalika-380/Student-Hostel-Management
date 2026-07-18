package com.example.repository;

import com.example.entity.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VisitorRepository extends JpaRepository<Visitor, Long> {
    @Query("SELECT v FROM Visitor v WHERE v.fullName LIKE %:keyword% OR v.phoneNumber LIKE %:keyword%")
    List<Visitor> searchVisitors(@Param("keyword") String keyword);
}