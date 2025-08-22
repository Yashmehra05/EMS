package com.example.employee_system.service;

import com.example.employee_system.dto.DeveloperRequest;
import com.example.employee_system.dto.ManagerRequest;
import com.example.employee_system.model.Developer;
import com.example.employee_system.model.Employee;
import com.example.employee_system.model.Manager;
import com.example.employee_system.repository.DeveloperRepository;
import com.example.employee_system.repository.EmployeeRepository;
import com.example.employee_system.repository.ManagerRepository;
import org.springframework.stereotype.Service;
import java.util.Comparator;
import java.util.List;
@Service
public class EmployeeService {
    private final EmployeeRepository employeeRepo;
    private final ManagerRepository managerRepo;
    private final DeveloperRepository developerRepo;
    public EmployeeService(EmployeeRepository employeeRepo,
                           ManagerRepository managerRepo, DeveloperRepository developerRepo) {
        this.employeeRepo = employeeRepo;
        this.managerRepo = managerRepo;
        this.developerRepo = developerRepo;
    }
    public List<Employee> getAll() {
        return employeeRepo.findAll();
    }
    public Manager addManager(ManagerRequest req) {
        Manager m = new Manager(req.name, req.department, req.baseSalary,
            req.bonus);
        return managerRepo.save(m);
    }
    public Developer addDeveloper(DeveloperRequest req) {
        Developer d = new Developer(req.name, req.department,
                req.baseSalary, req.programmingLanguage);
        return developerRepo.save(d);
    }
    public void delete(Long id) {
        employeeRepo.deleteById(id);
    }
    public Employee getById(Long id) {
        return employeeRepo.findById(id).orElse(null);
    }
    public Employee highestSalary() {
        return employeeRepo.findAll().stream()
                .max(Comparator.comparingDouble(Employee::getSalary))
                .orElse(null);
    }
}
