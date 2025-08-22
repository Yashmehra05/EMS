package com.example.employee_system.controller;

import com.example.employee_system.model.Employee;
import com.example.employee_system.repository.EmployeeRepository;
import com.example.employee_system.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.employee_system.model.Manager;
import com.example.employee_system.model.Developer;
import com.example.employee_system.dto.ManagerRequest;
import com.example.employee_system.dto.DeveloperRequest;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class EmployeeController {
    private final EmployeeService service;
    private final EmployeeRepository employeeRepository;

    public EmployeeController(EmployeeService service, EmployeeRepository employeeRepository) {
        this.service = service;
        this.employeeRepository = employeeRepository;
    }
    @GetMapping("/summary")
    public Map<String, Long> getEmployeeSummary() {
        long total = employeeRepository.count();
        long managers = employeeRepository.countByRoleIgnoreCase("Manager");
        long developers = employeeRepository.countByRoleIgnoreCase("Developer");

        Map<String, Long> summary = new HashMap<>();
        summary.put("totalEmployees", total);
        summary.put("managers", managers);
        summary.put("developers", developers);

        return summary;
    }

    // ---- Role distribution (pie chart) ----
    @GetMapping("/role-distribution")
    public Map<String, Long> getRoleDistribution() {
        Map<String, Long> result = new HashMap<>();
        result.put("Managers", employeeRepository.countByRoleIgnoreCase("manager"));
        result.put("Developers", employeeRepository.countByRoleIgnoreCase("developer"));
        return result;
    }

    // ---- Employees over time (line chart) ----
    @GetMapping("/employees-over-time")
    public List<Map<String, Object>> getEmployeesOverTime() {
        List<Employee> employees = employeeRepository.findAll();

        Map<String, Long> byDate = new TreeMap<>();
        for (Employee e : employees) {
            if (e.getCreatedAt() != null) {
                String d = e.getCreatedAt().toLocalDate().toString(); // yyyy-MM-dd
                byDate.put(d, byDate.getOrDefault(d, 0L) + 1L);
            }
        }

        // convert to array for Recharts
        List<Map<String, Object>> out = new ArrayList<>();
        for (Map.Entry<String, Long> it : byDate.entrySet()) {
            Map<String, Object> row = new HashMap<>();
            row.put("date", it.getKey());
            row.put("count", it.getValue());
            out.add(row);
        }
        return out;
    }

    // ---- existing endpoints ----
    @GetMapping
    public List<Employee> all() { return service.getAll(); }

    // IMPORTANT: restrict {id} to digits so it doesn't capture /employees-over-time
    @GetMapping("/{id:\\d+}")
    public Employee byId(@PathVariable Long id) { return service.getById(id); }

    @GetMapping("/highest-salary")
    public Employee highestSalary() { return service.highestSalary(); }

    @PostMapping("/managers")
    public Manager addManager(@RequestBody ManagerRequest req) { return service.addManager(req); }

    @PostMapping("/developers")
    public Developer addDeveloper(@RequestBody DeveloperRequest req) { return service.addDeveloper(req); }

    @DeleteMapping("/{id:\\d+}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
