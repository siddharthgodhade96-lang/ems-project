package com.siddharth.ems.mapper;

import com.siddharth.ems.dto.EmployeeRequestDTO;
import com.siddharth.ems.dto.EmployeeResponseDTO;
import com.siddharth.ems.entity.Employee;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface EmployeeMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "department", ignore = true)
    Employee toEntity(EmployeeRequestDTO dto);

    @Mapping(
            target = "fullName",
            expression = "java(employee.getFirstName() + \" \" + employee.getLastName())"
    )
    @Mapping(
            target = "department",
            source = "department.departmentName"
    )
    EmployeeResponseDTO toResponseDTO(Employee employee);

}