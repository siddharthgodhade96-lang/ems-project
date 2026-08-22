package com.siddharth.ems.repository;

import com.siddharth.ems.entity.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    Page<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrDesignationContainingIgnoreCase(
            String firstName,
            String lastName,
            String email,
            String designation,
            Pageable pageable
    );

    @Query("SELECT AVG(e.salary) FROM Employee e")
    Double getAverageSalary();

    @Query("SELECT MAX(e.salary) FROM Employee e")
    Double getHighestSalary();

    @Query("SELECT MIN(e.salary) FROM Employee e")
    Double getLowestSalary();
}