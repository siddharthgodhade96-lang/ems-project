package com.siddharth.ems.mapper;

import com.siddharth.ems.dto.DepartmentRequestDTO;
import com.siddharth.ems.dto.DepartmentResponseDTO;
import com.siddharth.ems.entity.Department;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface DepartmentMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "employees", ignore = true)
    Department toEntity(DepartmentRequestDTO dto);

    DepartmentResponseDTO toResponseDTO(Department department);

}