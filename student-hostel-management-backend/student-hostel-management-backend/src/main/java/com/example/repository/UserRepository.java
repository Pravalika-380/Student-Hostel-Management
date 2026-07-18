package com.example.repository;

import com.example.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Used by CustomUserDetailsService for handling dual login options
    Optional<User> findByUsernameOrEmail(String username, String email);

    // Used by AuthServiceImpl token refresher
    Optional<User> findByUsername(String username);

    // Used by AuthServiceImpl registration checks
    Boolean existsByUsername(String username);

    // Used by AuthServiceImpl registration checks
    Boolean existsByEmail(String email);
}
