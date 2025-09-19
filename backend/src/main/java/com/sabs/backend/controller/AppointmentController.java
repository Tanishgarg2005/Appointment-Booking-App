package com.sabs.backend.controller;

import com.sabs.backend.dto.BookingRequest;
import com.sabs.backend.model.Appointment;
import com.sabs.backend.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<?> createAppointment(
            @RequestBody BookingRequest bookingRequest,
            @AuthenticationPrincipal UserDetails userDetails) {

        // Security Check: Ensure a user is logged in.
        if (userDetails == null) {
            return ResponseEntity.status(401).body("You must be logged in to book an appointment.");
        }

        try {
            // Call the service to create the appointment, passing in the customer's email.
            Appointment newAppointment = appointmentService.createAppointment(bookingRequest, userDetails.getUsername());
            return ResponseEntity.ok(newAppointment);
        } catch (IllegalStateException e) {
            // Handle business logic errors (e.g., provider not found, service doesn't belong to provider).
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            // Handle any other unexpected errors.
            return ResponseEntity.status(500).body("An unexpected error occurred.");
        }
    }
}
