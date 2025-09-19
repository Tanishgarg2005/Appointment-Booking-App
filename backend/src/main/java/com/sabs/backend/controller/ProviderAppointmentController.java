package com.sabs.backend.controller;

import com.sabs.backend.dto.AppointmentDetailDTO;
import com.sabs.backend.model.Appointment;
import com.sabs.backend.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/provider/appointments")
public class ProviderAppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    // Endpoint for a provider to get a list of all their appointments
    @GetMapping
    public ResponseEntity<?> getProviderAppointments(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            List<AppointmentDetailDTO> appointments = appointmentService.getAppointmentsForProvider(userDetails.getUsername());
            return ResponseEntity.ok(appointments);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Endpoint for a provider to update the status of a specific appointment
    @PatchMapping("/{appointmentId}/status")
    public ResponseEntity<?> updateAppointmentStatus(
            @PathVariable Long appointmentId,
            @RequestBody AppointmentStatusUpdateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            AppointmentDetailDTO updatedAppointment = appointmentService.updateAppointmentStatus(
                    appointmentId,
                    request.getNewStatus(),
                    userDetails.getUsername()
            );
            return ResponseEntity.ok(updatedAppointment);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(e.getMessage());
        }
    }

    // A simple inner class to represent the JSON request body for status updates.
    // This avoids creating another file for a very simple DTO.
    static class AppointmentStatusUpdateRequest {
        private Appointment.AppointmentStatus newStatus;

        public Appointment.AppointmentStatus getNewStatus() {
            return newStatus;
        }

        public void setNewStatus(Appointment.AppointmentStatus newStatus) {
            this.newStatus = newStatus;
        }
    }
}