package com.siddharth.ems.service;

import com.siddharth.ems.dto.DepartmentRequestDTO;
import com.siddharth.ems.dto.DepartmentResponseDTO;
import com.siddharth.ems.entity.Department;
import com.siddharth.ems.exception.DepartmentNotFoundException;
import com.siddharth.ems.mapper.DepartmentMapper;
import com.siddharth.ems.repository.DepartmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DepartmentService {

    private final DepartmentRepository repository;
    private final DepartmentMapper mapper;

    public DepartmentService(
            DepartmentRepository repository,
            DepartmentMapper mapper) {

        this.repository = repository;
        this.mapper = mapper;
    }

    public List<DepartmentResponseDTO> getAllDepartments() {

        return repository.findAll()
                .stream()
                .map(mapper::toResponseDTO)
                .collect(Collectors.toList());

    }

    public DepartmentResponseDTO getDepartment(Long id) {

        Department department = repository.findById(id)
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : " + id));

        return mapper.toResponseDTO(department);

    }

    public DepartmentResponseDTO saveDepartment(
            DepartmentRequestDTO dto) {

        Department department = mapper.toEntity(dto);

        return mapper.toResponseDTO(
                repository.save(department));

    }

    public DepartmentResponseDTO updateDepartment(
            Long id,
            DepartmentRequestDTO dto) {

        Department department = repository.findById(id)
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : " + id));

        department.setDepartmentName(dto.getDepartmentName());
        department.setLocation(dto.getLocation());

        return mapper.toResponseDTO(
                repository.save(department));

    }

    public void deleteDepartment(Long id) {

        Department department = repository.findById(id)
                .orElseThrow(() ->
                        new DepartmentNotFoundException(
                                "Department not found with id : " + id));

        repository.delete(department);

    }

}