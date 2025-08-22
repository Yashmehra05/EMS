package com.example.employee_system.controller;

import com.example.employee_system.dto.ManagerRequest;
import com.example.employee_system.model.Manager;
import com.example.employee_system.service.EmployeeService;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/managers")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ManagerController {
    private final EmployeeService service;
    public ManagerController(EmployeeService service) {
        this.service = service; }
    @PostMapping
    public Manager create(@RequestBody ManagerRequest req) {
        return service.addManager(req); }
}
