package com.sabs.backend.dto;

import com.sabs.backend.model.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SignUpRequest {
    private String fullName;
    private String email;
    private String password;
    private Role role; // This is the new field
}

