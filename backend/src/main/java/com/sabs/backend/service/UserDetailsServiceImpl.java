package com.sabs.backend.service;

import com.sabs.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // --- THIS IS THE FIX ---
        // The previous code returned a generic User object with no roles assigned.
        // We must return the actual user object we fetch from the database.
        // Our own User class already implements the UserDetails interface correctly
        // and provides the user's specific role (ADMIN, PROVIDER, etc.).
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }
}