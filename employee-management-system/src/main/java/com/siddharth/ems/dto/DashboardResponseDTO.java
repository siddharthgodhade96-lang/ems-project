package com.siddharth.ems.dto;

public class DashboardResponseDTO {

    private long totalEmployees;
    private long totalDepartments;
    private long totalUsers;
    private long totalAdmins;

    private Double averageSalary;
    private Double highestSalary;
    private Double lowestSalary;

    public DashboardResponseDTO() {
    }

    public DashboardResponseDTO(
            long totalEmployees,
            long totalDepartments,
            long totalUsers,
            long totalAdmins,
            Double averageSalary,
            Double highestSalary,
            Double lowestSalary) {

        this.totalEmployees = totalEmployees;
        this.totalDepartments = totalDepartments;
        this.totalUsers = totalUsers;
        this.totalAdmins = totalAdmins;
        this.averageSalary = averageSalary;
        this.highestSalary = highestSalary;
        this.lowestSalary = lowestSalary;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getTotalAdmins() {
        return totalAdmins;
    }

    public void setTotalAdmins(long totalAdmins) {
        this.totalAdmins = totalAdmins;
    }

    public Double getAverageSalary() {
        return averageSalary;
    }

    public void setAverageSalary(Double averageSalary) {
        this.averageSalary = averageSalary;
    }

    public Double getHighestSalary() {
        return highestSalary;
    }

    public void setHighestSalary(Double highestSalary) {
        this.highestSalary = highestSalary;
    }

    public Double getLowestSalary() {
        return lowestSalary;
    }

    public void setLowestSalary(Double lowestSalary) {
        this.lowestSalary = lowestSalary;
    }
}