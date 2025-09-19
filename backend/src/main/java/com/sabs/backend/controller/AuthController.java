package com.sabs.backend.controller;

import com.sabs.backend.dto.JwtAuthenticationResponse;
import com.sabs.backend.dto.LoginRequest;
import com.sabs.backend.dto.SignUpRequest;
import com.sabs.backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody SignUpRequest signUpRequest) {
        try {
            authService.registerUser(signUpRequest);
            return new ResponseEntity<>("User registered successfully!", HttpStatus.CREATED);
        } catch (IllegalStateException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest) {
        try {
            JwtAuthenticationResponse token = authService.loginUser(loginRequest);
            return ResponseEntity.ok(token);
        } catch (BadCredentialsException e) {
            return new ResponseEntity<>("Invalid email or password", HttpStatus.UNAUTHORIZED);
        }
    }
}
// ```

// ### Explanation of the New `loginUser` Method:

// * **`@PostMapping("/login")`**: This maps the method to handle POST requests to `/api/auth/login`.
// * **`@RequestBody LoginRequest loginRequest`**: It expects a JSON object in the request body that matches our `LoginRequest` DTO (i.e., an `email` and `password`).
// * **`try...catch` Block**:
//     * **Success**: If the `authService.loginUser` method succeeds, it returns the JWT response. We then wrap this in a `ResponseEntity.ok()` which sends a `200 OK` status back to the user, along with the token.
//     * **Failure**: If the `authenticationManager` inside our service fails (because of a wrong password, for example), it throws a `BadCredentialsException`. We catch this specific exception and return a clear error message with a `401 UNAUTHORIZED` status.

// ### How to Test

// You can now test the complete login flow using Postman, just like you did for registration.

// 1.  **Restart** your Spring Boot application.
// 2.  Create a new request in Postman.
// 3.  Set the method to **POST** and the URL to `http://localhost:8080/api/auth/login`.
// 4.  In the **Body** tab, select **raw** and **JSON**, and enter the credentials of the user you registered earlier:
//     ```json
//     {
//         "email": "test@example.com",
//         "password": "password123"
//     }
//     ```
// 5.  Click **Send**.

// You should receive a `200 OK` response, and the body will contain your JWT, which will look something like this:
// ```json
// {
//     "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNzE1Nz..."
// }

