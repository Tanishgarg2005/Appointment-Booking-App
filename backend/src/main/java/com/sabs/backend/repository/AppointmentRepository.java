package com.sabs.backend.repository;

import com.sabs.backend.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findAllByCustomerId(Long customerId);

    // This new JPQL query uses 'JOIN FETCH' to eagerly load the related
    // customer and service entities in a single database query. This prevents
    // potential lazy loading errors on the server.
    @Query("SELECT a FROM Appointment a JOIN FETCH a.customer JOIN FETCH a.service WHERE a.provider.id = :providerId ORDER BY a.appointmentDateTime DESC")
    List<Appointment> findAllByProviderIdWithDetails(@Param("providerId") Long providerId);
    
    // We keep the old method, but the new one will be used for the appointments page.
    List<Appointment> findAllByProviderIdOrderByAppointmentDateTimeDesc(Long providerId);

    List<Appointment> findAllByProviderIdAndAppointmentDateTimeBetween(
            Long providerId,
            LocalDateTime start,
            LocalDateTime end
    );

    @Transactional
    void deleteAllByCustomerId(Long customerId);
}
