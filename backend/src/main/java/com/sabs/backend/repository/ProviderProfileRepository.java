package com.sabs.backend.repository;

import com.sabs.backend.model.ProviderProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProviderProfileRepository extends JpaRepository<ProviderProfile, Long> {

    Optional<ProviderProfile> findByUserId(Long userId);

    // This is the simplified search method that finds all providers.
    @Query("SELECT p FROM ProviderProfile p WHERE " +
           "(LOWER(p.businessName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.specialization) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.location) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    List<ProviderProfile> searchByTerm(@Param("searchTerm") String searchTerm);
}
