package com.sabs.backend.controller;

import com.sabs.backend.dto.ServiceRequest;
import com.sabs.backend.model.Service;
import com.sabs.backend.service.ServiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/provider/services")
public class ServiceController {

    @Autowired
    private ServiceService serviceService;

    // Endpoint for a provider to ADD a new service to their profile
    @PostMapping
    public ResponseEntity<?> addService(@RequestBody ServiceRequest request, @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            Service newService = serviceService.addServiceToProfile(request, userDetails.getUsername());
            return ResponseEntity.ok(newService);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Endpoint for a provider to GET a list of their own services
    @GetMapping
    public ResponseEntity<?> getMyServices(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            List<Service> services = serviceService.getServicesForProvider(userDetails.getUsername());
            return ResponseEntity.ok(services);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // --- THIS IS THE NEW UPDATE ENDPOINT ---
    @PutMapping("/{serviceId}")
    public ResponseEntity<?> updateService(
            @PathVariable Long serviceId,
            @RequestBody ServiceRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            Service updatedService = serviceService.updateService(serviceId, request, userDetails.getUsername());
            return ResponseEntity.ok(updatedService);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(e.getMessage());
        }
    }

    // --- THIS IS THE NEW DELETE ENDPOINT ---
    @DeleteMapping("/{serviceId}")
    public ResponseEntity<?> deleteService(
            @PathVariable Long serviceId,
            @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        try {
            serviceService.deleteService(serviceId, userDetails.getUsername());
            return ResponseEntity.ok().body("Service deleted successfully.");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(e.getMessage());
        }
    }
}

