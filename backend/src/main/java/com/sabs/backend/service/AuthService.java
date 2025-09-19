package com.sabs.backend.service;

import com.sabs.backend.dto.JwtAuthenticationResponse;
import com.sabs.backend.dto.LoginRequest;
import com.sabs.backend.dto.SignUpRequest;
import com.sabs.backend.model.Role;
import com.sabs.backend.model.User;
import com.sabs.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;

    public User registerUser(SignUpRequest signUpRequest) {
        if (userRepository.findByEmail(signUpRequest.getEmail()).isPresent()) {
            throw new IllegalStateException("Email already in use");
        }

        User user = new User();
        user.setFullName(signUpRequest.getFullName());
        user.setEmail(signUpRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        
        // This is the key change: We now set the role from the request.
        // We also add a check to default to CUSTOMER if no role is provided.
        if (signUpRequest.getRole() == null) {
            user.setRole(Role.CUSTOMER);
        } else {
            user.setRole(signUpRequest.getRole());
        }

        return userRepository.save(user);
    }

    public JwtAuthenticationResponse loginUser(LoginRequest loginRequest) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("fullName", user.getFullName());
        extraClaims.put("role", user.getRole());

        String token = jwtService.generateToken(extraClaims, user);

        return new JwtAuthenticationResponse(token);
    }
}

