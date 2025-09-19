package com.sabs.backend.controller;

import com.sabs.backend.model.Availability;
import com.sabs.backend.service.AvailabilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/provider/availability")
public class AvailabilityController {

    @Autowired
    private AvailabilityService availabilityService;

    @GetMapping
    public ResponseEntity<?> getMyAvailability(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            List<Availability> availabilities = availabilityService.getAvailabilityForProvider(userDetails.getUsername());
            return ResponseEntity.ok(availabilities);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping
    public ResponseEntity<?> saveMyAvailability(@RequestBody List<Availability> availabilityList, @AuthenticationPrincipal UserDetails userDetails) {
        try {
            List<Availability> savedAvailabilities = availabilityService.saveAvailability(availabilityList, userDetails.getUsername());
            return ResponseEntity.ok(savedAvailabilities);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}