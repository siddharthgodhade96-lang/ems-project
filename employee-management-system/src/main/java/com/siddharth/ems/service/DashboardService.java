package com.siddharth.ems.service;

import com.siddharth.ems.dto.DashboardResponseDTO;
import com.siddharth.ems.entity.Role;
import com.siddharth.ems.repository.DepartmentRepository;
import com.siddharth.ems.repository.EmployeeRepository;
import com.siddharth.ems.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;

    public DashboardService(
            EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository,
            UserRepository userRepository) {

        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.userRepository = userRepository;
    }

    public DashboardResponseDTO getDashboardData() {

        long totalEmployees =
                employeeRepository.count();

        long totalDepartments =
                departmentRepository.count();

        long totalUsers =
                userRepository.count();

        long totalAdmins =
                userRepository.countByRole(Role.ROLE_ADMIN);

        Double averageSalary =
                employeeRepository.getAverageSalary();

        Double highestSalary =
                employeeRepository.getHighestSalary();

        Double lowestSalary =
                employeeRepository.getLowestSalary();

        return new DashboardResponseDTO(
                totalEmployees,
                totalDepartments,
                totalUsers,
                totalAdmins,
                averageSalary,
                highestSalary,
                lowestSalary
        );
    }
}