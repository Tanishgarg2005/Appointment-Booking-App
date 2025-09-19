package com.sabs.backend.controller;

import com.sabs.backend.dto.AppointmentDetailDTO;
import com.sabs.backend.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping; // Import DeleteMapping
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/customer/appointments")
public class CustomerAppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    // Existing method to get bookings
    @GetMapping("/my-bookings")
    public ResponseEntity<?> getCustomerAppointments(@AuthenticationPrincipal UserDetails userDetails) {
        // ... this method remains unchanged
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            List<AppointmentDetailDTO> appointments = appointmentService.getAppointmentsForCustomer(userDetails.getUsername());
            return ResponseEntity.ok(appointments);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // --- THIS IS THE NEW ENDPOINT ---
    @DeleteMapping("/my-bookings")
    public ResponseEntity<?> clearCustomerAppointments(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            appointmentService.clearAppointmentHistoryForCustomer(userDetails.getUsername());
            return ResponseEntity.ok().body("Appointment history cleared successfully.");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}