package com.siddharth.ems.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    // ==========================================
    // TEST ADMIN ENDPOINT
    // ==========================================

    @GetMapping("/test")
    public String adminTest(Authentication authentication) {

        System.out.println("=================================");
        System.out.println("ADMIN ENDPOINT ACCESSED");
        System.out.println("Username: "
                + authentication.getName());

        System.out.println("Authorities:");

        for (GrantedAuthority authority :
                authentication.getAuthorities()) {

            System.out.println(
                    "Authority: "
                    + authority.getAuthority()
            );
        }

        System.out.println("=================================");

        return "Admin endpoint is working. "
                + "Welcome "
                + authentication.getName();
    }
}