package com.example.employee_system.model;

import jakarta.persistence.*;
@Entity
@DiscriminatorValue("DEVELOPER")
public class Developer extends Employee {
    private String programmingLanguage;
    public Developer() {}
    public Developer(String name, String department, double baseSalary,
                     String programmingLanguage) {super(name, department, baseSalary);
        this.programmingLanguage = programmingLanguage;
    }
    public String getProgrammingLanguage() { return programmingLanguage; }
    public void setProgrammingLanguage(String programmingLanguage) {
        this.programmingLanguage = programmingLanguage; }
}