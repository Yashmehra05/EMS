package com.example.employee_system.model;

import jakarta.persistence.*;
@Entity
@DiscriminatorValue("MANAGER")
public class Manager extends Employee {
    private double bonus;
    public Manager() {}
    public Manager(String name, String department, double baseSalary, double
            bonus) {
        super(name, department, baseSalary);
        this.bonus = bonus;
    }
    public double getBonus() { return bonus; }
    public void setBonus(double bonus) { this.bonus = bonus; }
    @Override
    @Transient
    public double getSalary() {
        return getBaseSalary() + bonus;
    }
}