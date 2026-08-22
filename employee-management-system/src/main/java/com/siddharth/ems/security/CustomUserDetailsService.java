package com.siddharth.ems.security;

import com.siddharth.ems.entity.User;
import com.siddharth.ems.repository.UserRepository;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class CustomUserDetailsService
        implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(
            UserRepository userRepository) {

        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(
            String username)
            throws UsernameNotFoundException {

        User user =
                userRepository
                        .findByUsername(username)
                        .orElseThrow(() ->
                                new UsernameNotFoundException(
                                        "User not found: "
                                                + username
                                )
                        );

        // -----------------------------------------
        // Get role from database
        // -----------------------------------------

        String role = user.getRole().name();

        System.out.println(
                "User: " + username
        );

        System.out.println(
                "Database Role: " + role
        );

        // -----------------------------------------
        // Make sure ROLE_ prefix exists
        // -----------------------------------------

        if (!role.startsWith("ROLE_")) {

            role = "ROLE_" + role;
        }

        System.out.println(
                "Spring Security Authority: "
                        + role
        );

        return new org.springframework.security
                .core.userdetails.User(

                user.getUsername(),

                user.getPassword(),

                Collections.singletonList(
                        new SimpleGrantedAuthority(role)
                )
        );
    }
}