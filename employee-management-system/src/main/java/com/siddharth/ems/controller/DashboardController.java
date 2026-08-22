package com.siddharth.ems.controller;

import com.siddharth.ems.dto.ApiResponse;
import com.siddharth.ems.dto.DashboardResponseDTO;
import com.siddharth.ems.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(
            DashboardService dashboardService) {

        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<DashboardResponseDTO>> getDashboard() {

        DashboardResponseDTO dashboard =
                dashboardService.getDashboardData();

        ApiResponse<DashboardResponseDTO> response =
                new ApiResponse<>(
                        true,
                        "Dashboard data fetched successfully",
                        dashboard
                );

        return ResponseEntity.ok(response);
    }
}