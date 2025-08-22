package com.example.employee_system.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "employees")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "role", discriminatorType = DiscriminatorType.STRING)
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String department;

    // store base salary; subclasses can add to it
    private double baseSalary;

    // --- NEW: persist creation timestamp once ---
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    // --- NEW: read the discriminator value (role) as a read-only field
    // so Spring Data can do countByRole("Manager"/"Developer")
    @Column(name = "role", insertable = false, updatable = false)
    private String role;

    public Employee() {}

    public Employee(String name, String department, double baseSalary) {
        this.name = name;
        this.department = department;
        this.baseSalary = baseSalary;
    }

    // Auto-set createdAt when the row is first inserted
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Computed salary; JPA ignores this field but it’s returned in JSON
    @Transient
    public double getSalary() { return baseSalary; }

    // Getters/Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public double getBaseSalary() { return baseSalary; }
    public void setBaseSalary(double baseSalary) { this.baseSalary = baseSalary; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public String getRole() { return role; }
    // no setter for role (it’s controlled by the subclass discriminator)
}
