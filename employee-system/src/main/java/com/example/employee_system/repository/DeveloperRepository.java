package com.example.employee_system.repository;

import com.example.employee_system.model.Developer;
import org.springframework.data.jpa.repository.JpaRepository;
public interface DeveloperRepository extends JpaRepository<Developer, Long>
{}
