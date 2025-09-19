package com.sabs.backend.repository;

import com.sabs.backend.model.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {

    // By following this naming convention, Spring Data JPA will automatically
    // generate the SQL query to find all services linked to a specific provider profile ID.
    List<Service> findAllByProviderProfileId(Long profileId);

}
