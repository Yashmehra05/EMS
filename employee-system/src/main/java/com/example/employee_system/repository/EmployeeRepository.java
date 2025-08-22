package com.example.employee_system.repository;

import com.example.employee_system.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    long countByRoleIgnoreCase(String role);
}



