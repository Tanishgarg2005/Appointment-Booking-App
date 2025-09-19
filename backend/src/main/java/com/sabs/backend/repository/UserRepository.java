package com.sabs.backend.repository;

import com.sabs.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Spring Data JPA will automatically implement this method for us.
    // It will generate a query that finds a user by their email address.
    Optional<User> findByEmail(String email);
}
