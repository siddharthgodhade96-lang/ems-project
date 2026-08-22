package com.siddharth.ems.service;

import com.siddharth.ems.dto.LoginRequest;
import com.siddharth.ems.dto.LoginResponse;
import com.siddharth.ems.dto.RegisterRequest;
import com.siddharth.ems.entity.Role;
import com.siddharth.ems.entity.User;
import com.siddharth.ems.exception.UsernameAlreadyExistsException;
import com.siddharth.ems.repository.UserRepository;
import com.siddharth.ems.security.CustomUserDetailsService;
import com.siddharth.ems.security.jwt.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;

    public AuthenticationService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager,
            CustomUserDetailsService userDetailsService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
    }

    // ===========================
    // REGISTER
    // ===========================

    public String register(RegisterRequest request) {

    	if (userRepository.findByUsername(request.getUsername()).isPresent()) {
    	    throw new UsernameAlreadyExistsException(
    	            "Username already exists: " + request.getUsername()
    	    );
    	}

        User user = new User();

        user.setUsername(request.getUsername());

        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        // Default role if not provided
        user.setRole(
                request.getRole() == null
                        ? Role.ROLE_USER
                        : request.getRole()
        );

        userRepository.save(user);

        return "User Registered Successfully";
    }

    // ===========================
    // LOGIN
    // ===========================

    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(

                new UsernamePasswordAuthenticationToken(

                        request.getUsername(),

                        request.getPassword()

                )

        );

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(
                        request.getUsername()
                );

        String token =
                jwtService.generateToken(userDetails);

        User user = userRepository.findByUsername(
                request.getUsername()
        ).orElseThrow();

        LoginResponse response = new LoginResponse();

        response.setToken(token);
        response.setUsername(user.getUsername());
        response.setRole(user.getRole().name());

        return response;

    }

}