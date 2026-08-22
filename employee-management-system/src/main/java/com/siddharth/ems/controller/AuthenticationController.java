package com.siddharth.ems.controller;

import com.siddharth.ems.dto.ApiResponse;
import com.siddharth.ems.dto.LoginRequest;
import com.siddharth.ems.dto.LoginResponse;
import com.siddharth.ems.dto.RegisterRequest;
import com.siddharth.ems.service.AuthenticationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    public AuthenticationController(AuthenticationService authenticationService) {
        this.authenticationService = authenticationService;
    }

    // ===========================
    // REGISTER
    // ===========================

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<String>> register(

            @Valid
            @RequestBody RegisterRequest request) {

        String message = authenticationService.register(request);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        message,
                        null
                )
        );
    }

    // ===========================
    // LOGIN
    // ===========================

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(

            @Valid
            @RequestBody LoginRequest request) {

        LoginResponse response =
                authenticationService.login(request);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Login Successful",
                        response
                )
        );
    }

}