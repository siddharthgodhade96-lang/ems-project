package com.siddharth.ems.controller;

import com.siddharth.ems.dto.ApiResponse;
import com.siddharth.ems.dto.DepartmentRequestDTO;
import com.siddharth.ems.dto.DepartmentResponseDTO;
import com.siddharth.ems.service.DepartmentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {

    private final DepartmentService service;

    public DepartmentController(DepartmentService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DepartmentResponseDTO>>> getAllDepartments() {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Departments fetched successfully",
                        service.getAllDepartments()
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponseDTO>> getDepartment(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department fetched successfully",
                        service.getDepartment(id)
                )
        );
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DepartmentResponseDTO>> saveDepartment(
            @Valid
            @RequestBody DepartmentRequestDTO dto) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department added successfully",
                        service.saveDepartment(dto)
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponseDTO>> updateDepartment(
            @PathVariable Long id,
            @Valid
            @RequestBody DepartmentRequestDTO dto) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department updated successfully",
                        service.updateDepartment(id, dto)
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deleteDepartment(
            @PathVariable Long id) {

        service.deleteDepartment(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department deleted successfully",
                        null
                )
        );
    }

}