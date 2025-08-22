package com.example.employee_system.controller;

import com.example.employee_system.dto.DeveloperRequest;
import com.example.employee_system.model.Developer;
import com.example.employee_system.service.EmployeeService;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/developers")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class DeveloperController {
    private final EmployeeService service;
    public DeveloperController(EmployeeService service) {
        this.service = service; }
    @PostMapping
    public Developer create(@RequestBody DeveloperRequest req) {
        return service.addDeveloper(req); }
}
