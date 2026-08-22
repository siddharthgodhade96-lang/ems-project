package com.siddharth.ems.controller;

import com.siddharth.ems.dto.ApiResponse;
import com.siddharth.ems.dto.EmployeeRequestDTO;
import com.siddharth.ems.dto.EmployeeResponseDTO;
import com.siddharth.ems.dto.PageResponseDTO;
import com.siddharth.ems.service.EmployeeService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;

import jakarta.validation.Valid;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;


@RestController
@RequestMapping("/api/employees")
@SecurityRequirement(name = "bearerAuth")
public class EmployeeController {

    private final EmployeeService employeeService;


    public EmployeeController(EmployeeService employeeService) {

        this.employeeService = employeeService;
    }


    // =========================================================
    // GET ALL EMPLOYEES
    // =========================================================

    @GetMapping
    public ResponseEntity<ApiResponse<List<EmployeeResponseDTO>>>
    getAllEmployees() {

        List<EmployeeResponseDTO> employees =
                employeeService.getAllEmployees();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employees fetched successfully",
                        employees
                )
        );
    }


    // =========================================================
    // SEARCH EMPLOYEES
    // IMPORTANT: Keep this BEFORE /{id}
    // =========================================================

    @GetMapping("/search")
    public ResponseEntity<
            ApiResponse<PageResponseDTO<EmployeeResponseDTO>>
            > searchEmployees(

            @RequestParam(defaultValue = "")
            String keyword,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            @RequestParam(defaultValue = "id")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDir) {

        PageResponseDTO<EmployeeResponseDTO> result =
                employeeService.searchEmployees(
                        keyword,
                        page,
                        size,
                        sortBy,
                        sortDir
                );

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employees fetched successfully",
                        result
                )
        );
    }


    // =========================================================
    // GET EMPLOYEE BY ID
    // =========================================================

    @GetMapping("/{id}")
    public ResponseEntity<
            ApiResponse<EmployeeResponseDTO>
            > getEmployeeById(

            @PathVariable Long id) {

        EmployeeResponseDTO employee =
                employeeService.getEmployeeById(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee fetched successfully",
                        employee
                )
        );
    }


    // =========================================================
    // ADD EMPLOYEE
    // =========================================================

    @PostMapping
    public ResponseEntity<
            ApiResponse<EmployeeResponseDTO>
            > addEmployee(

            @Valid
            @RequestBody EmployeeRequestDTO dto) {

        EmployeeResponseDTO employee =
                employeeService.saveEmployee(dto);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee added successfully",
                        employee
                )
        );
    }


    // =========================================================
    // UPDATE EMPLOYEE
    // =========================================================

    @PutMapping("/{id}")
    public ResponseEntity<
            ApiResponse<EmployeeResponseDTO>
            > updateEmployee(

            @PathVariable Long id,

            @Valid
            @RequestBody EmployeeRequestDTO dto) {

        EmployeeResponseDTO employee =
                employeeService.updateEmployee(
                        id,
                        dto
                );

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee updated successfully",
                        employee
                )
        );
    }


    // =========================================================
    // DELETE EMPLOYEE
    // =========================================================

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>>
    deleteEmployee(

            @PathVariable Long id) {

        employeeService.deleteEmployee(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee deleted successfully",
                        null
                )
        );
    }


    // =========================================================
    // UPLOAD PROFILE PHOTO
    // =========================================================

    @PostMapping(
            value = "/{id}/upload-photo",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<
            ApiResponse<EmployeeResponseDTO>
            > uploadPhoto(

            @PathVariable Long id,

            @RequestParam("file")
            MultipartFile file) {

        EmployeeResponseDTO employee =
                employeeService.uploadProfilePhoto(
                        id,
                        file
                );

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Profile photo uploaded successfully",
                        employee
                )
        );
    }


    // =========================================================
    // GET PROFILE PHOTO
    // =========================================================
    //
    // This endpoint is used by React:
    //
    // http://localhost:9090/api/employees/6/photo
    //
    // =========================================================

    @GetMapping(
            value = "/{id}/photo",
            produces = MediaType.APPLICATION_OCTET_STREAM_VALUE
    )
    public ResponseEntity<byte[]> getProfilePhoto(
            @PathVariable Long id) {

        return employeeService.getProfilePhoto(id);
    }
}