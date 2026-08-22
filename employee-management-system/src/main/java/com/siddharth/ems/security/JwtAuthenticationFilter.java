package com.siddharth.ems.security;

import com.siddharth.ems.security.jwt.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.lang.NonNull;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;

import org.springframework.stereotype.Component;

import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter
        extends OncePerRequestFilter {

    private final JwtService jwtService;

    private final CustomUserDetailsService userDetailsService;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            CustomUserDetailsService userDetailsService) {

        this.jwtService = jwtService;

        this.userDetailsService =
                userDetailsService;
    }

    @Override
    protected void doFilterInternal(

            @NonNull HttpServletRequest request,

            @NonNull HttpServletResponse response,

            @NonNull FilterChain filterChain)

            throws ServletException, IOException {

        System.out.println();
        System.out.println(
                "=========================================="
        );

        System.out.println(
                "JWT AUTHENTICATION FILTER"
        );

        System.out.println(
                "Request Method: "
                        + request.getMethod()
        );

        System.out.println(
                "Request URI: "
                        + request.getRequestURI()
        );

        System.out.println(
                "=========================================="
        );

        // =====================================================
        // GET AUTHORIZATION HEADER
        // =====================================================

        String authHeader =
                request.getHeader("Authorization");

        System.out.println(
                "Authorization Header Present: "
                        + (authHeader != null)
        );

        // =====================================================
        // NO TOKEN
        // =====================================================

        if (authHeader == null ||
                !authHeader.startsWith("Bearer ")) {

            System.out.println(
                    "No Bearer JWT token found."
            );

            filterChain.doFilter(
                    request,
                    response
            );

            return;
        }

        // =====================================================
        // EXTRACT TOKEN
        // =====================================================

        String jwt =
                authHeader.substring(7);

        System.out.println(
                "Bearer JWT token received."
        );

        try {

            // =================================================
            // EXTRACT USERNAME
            // =================================================

            String username =
                    jwtService.extractUsername(jwt);

            System.out.println(
                    "Username extracted from JWT: "
                            + username
            );

            // =================================================
            // CHECK EXISTING AUTHENTICATION
            // =================================================

            Authentication existingAuthentication =
                    SecurityContextHolder
                            .getContext()
                            .getAuthentication();

            System.out.println(
                    "Existing Authentication: "
                            + existingAuthentication
            );

            // =================================================
            // LOAD USER
            // =================================================

            if (username != null &&
                    existingAuthentication == null) {

                UserDetails userDetails =
                        userDetailsService
                                .loadUserByUsername(
                                        username
                                );

                System.out.println(
                        "User loaded from database: "
                                + userDetails.getUsername()
                );

                System.out.println(
                        "User authorities: "
                                + userDetails.getAuthorities()
                );

                // =============================================
                // VALIDATE TOKEN
                // =============================================

                boolean valid =
                        jwtService.isTokenValid(
                                jwt,
                                userDetails
                        );

                System.out.println(
                        "JWT Token Valid: "
                                + valid
                );

                if (valid) {

                    // =========================================
                    // CREATE AUTHENTICATION
                    // =========================================

                    UsernamePasswordAuthenticationToken
                            authToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    // =========================================
                    // REQUEST DETAILS
                    // =========================================

                    authToken.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );

                    // =========================================
                    // SET SECURITY CONTEXT
                    // =========================================

                    SecurityContextHolder
                            .getContext()
                            .setAuthentication(
                                    authToken
                            );

                    System.out.println(
                            "=========================================="
                    );

                    System.out.println(
                            "AUTHENTICATION SUCCESSFUL"
                    );

                    System.out.println(
                            "Username: "
                                    + userDetails.getUsername()
                    );

                    System.out.println(
                            "Authorities: "
                                    + userDetails.getAuthorities()
                    );

                    System.out.println(
                            "=========================================="
                    );

                } else {

                    System.out.println(
                            "=========================================="
                    );

                    System.out.println(
                            "JWT TOKEN INVALID"
                    );

                    System.out.println(
                            "=========================================="
                    );
                }

            } else {

                if (username == null) {

                    System.out.println(
                            "Username extracted from JWT is NULL."
                    );

                } else {

                    System.out.println(
                            "SecurityContext already contains authentication."
                    );
                }
            }

        } catch (Exception e) {

            System.out.println(
                    "=========================================="
            );

            System.out.println(
                    "JWT PROCESSING ERROR"
            );

            System.out.println(
                    "Error Type: "
                            + e.getClass().getName()
            );

            System.out.println(
                    "Error Message: "
                            + e.getMessage()
            );

            System.out.println(
                    "=========================================="
            );

            e.printStackTrace();
        }

        // =====================================================
        // CONTINUE FILTER CHAIN
        // =====================================================

        filterChain.doFilter(
                request,
                response
        );
    }
}