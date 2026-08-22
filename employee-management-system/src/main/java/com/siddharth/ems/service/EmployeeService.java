package com.siddharth.ems.service;

import com.siddharth.ems.dto.EmployeeRequestDTO;
import com.siddharth.ems.dto.EmployeeResponseDTO;
import com.siddharth.ems.dto.PageResponseDTO;
import com.siddharth.ems.entity.Department;
import com.siddharth.ems.entity.Employee;
import com.siddharth.ems.exception.DepartmentNotFoundException;
import com.siddharth.ems.exception.EmployeeNotFoundException;
import com.siddharth.ems.mapper.EmployeeMapper;
import com.siddharth.ems.repository.DepartmentRepository;
import com.siddharth.ems.repository.EmployeeRepository;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.stereotype.Service;

import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;


@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    private final DepartmentRepository departmentRepository;

    private final EmployeeMapper employeeMapper;

    private final FileStorageService fileStorageService;


    // =========================================================
    // CONSTRUCTOR
    // =========================================================

    public EmployeeService(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository,
            EmployeeMapper employeeMapper,
            FileStorageService fileStorageService) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.employeeMapper = employeeMapper;
        this.fileStorageService = fileStorageService;
    }


    // =========================================================
    // GET ALL EMPLOYEES
    // =========================================================

    public List<EmployeeResponseDTO> getAllEmployees() {

        List<Employee> employees =
                employeeRepository.findAll();

        return employees.stream()
                .map(employeeMapper::toResponseDTO)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET EMPLOYEE BY ID
    // =========================================================

    public EmployeeResponseDTO getEmployeeById(Long id) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new EmployeeNotFoundException(
                                        "Employee not found with id : "
                                                + id
                                )
                        );

        return employeeMapper.toResponseDTO(employee);
    }


    // =========================================================
    // SAVE EMPLOYEE
    // =========================================================

    public EmployeeResponseDTO saveEmployee(
            EmployeeRequestDTO dto) {

        Employee employee =
                employeeMapper.toEntity(dto);


        Department department =
                departmentRepository.findById(
                        dto.getDepartmentId()
                )
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : "
                                        + dto.getDepartmentId()
                        )
                );


        employee.setDepartment(department);


        Employee savedEmployee =
                employeeRepository.save(employee);


        return employeeMapper.toResponseDTO(
                savedEmployee
        );
    }


    // =========================================================
    // UPDATE EMPLOYEE
    // =========================================================

    public EmployeeResponseDTO updateEmployee(
            Long id,
            EmployeeRequestDTO dto) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new EmployeeNotFoundException(
                                        "Employee not found with id : "
                                                + id
                                )
                        );


        Department department =
                departmentRepository.findById(
                        dto.getDepartmentId()
                )
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : "
                                        + dto.getDepartmentId()
                        )
                );


        employee.setFirstName(
                dto.getFirstName()
        );

        employee.setLastName(
                dto.getLastName()
        );

        employee.setEmail(
                dto.getEmail()
        );

        employee.setPhone(
                dto.getPhone()
        );

        employee.setSalary(
                dto.getSalary()
        );

        employee.setDesignation(
                dto.getDesignation()
        );

        employee.setJoiningDate(
                dto.getJoiningDate()
        );

        employee.setDepartment(
                department
        );


        Employee updatedEmployee =
                employeeRepository.save(employee);


        return employeeMapper.toResponseDTO(
                updatedEmployee
        );
    }


    // =========================================================
    // DELETE EMPLOYEE
    // =========================================================

    public void deleteEmployee(Long id) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new EmployeeNotFoundException(
                                        "Employee not found with id : "
                                                + id
                                )
                        );


        employeeRepository.delete(employee);
    }


    // =========================================================
    // SEARCH EMPLOYEES
    // =========================================================

    public PageResponseDTO<EmployeeResponseDTO>
    searchEmployees(
            String keyword,
            int page,
            int size,
            String sortBy,
            String sortDir) {


        Sort sort =
                sortDir.equalsIgnoreCase("asc")
                        ? Sort.by(sortBy).ascending()
                        : Sort.by(sortBy).descending();


        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        sort
                );


        Page<Employee> employeePage =
                employeeRepository
                        .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrDesignationContainingIgnoreCase(
                                keyword,
                                keyword,
                                keyword,
                                keyword,
                                pageable
                        );


        List<EmployeeResponseDTO> employees =
                employeePage
                        .getContent()
                        .stream()
                        .map(employeeMapper::toResponseDTO)
                        .toList();


        return new PageResponseDTO<>(
                employees,
                employeePage.getNumber(),
                employeePage.getSize(),
                employeePage.getTotalElements(),
                employeePage.getTotalPages(),
                employeePage.isLast()
        );
    }


    // =========================================================
    // UPLOAD PROFILE PHOTO
    // =========================================================

    public EmployeeResponseDTO uploadProfilePhoto(
            Long employeeId,
            MultipartFile file) {


        Employee employee =
                employeeRepository.findById(employeeId)
                        .orElseThrow(() ->
                                new EmployeeNotFoundException(
                                        "Employee not found with id : "
                                                + employeeId
                                )
                        );


        String fileName =
                fileStorageService.uploadFile(file);


        employee.setProfilePhoto(fileName);


        Employee updatedEmployee =
                employeeRepository.save(employee);


        return employeeMapper.toResponseDTO(
                updatedEmployee
        );
    }


    // =========================================================
    // GET PROFILE PHOTO
    // =========================================================

    public ResponseEntity<byte[]> getProfilePhoto(
            Long employeeId) {


        Employee employee =
                employeeRepository.findById(employeeId)
                        .orElseThrow(() ->
                                new EmployeeNotFoundException(
                                        "Employee not found with id : "
                                                + employeeId
                                )
                        );


        String fileName =
                employee.getProfilePhoto();


        if (fileName == null ||
                fileName.isBlank()) {

            return ResponseEntity.notFound().build();
        }


        byte[] image =
                fileStorageService.getFile(fileName);


        String contentType =
                fileStorageService.getContentType(fileName);


        return ResponseEntity.ok()
                .contentType(
                        MediaType.parseMediaType(
                                contentType
                        )
                )
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" +
                                fileName +
                                "\""
                )
                .body(image);
    }
}