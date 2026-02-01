package com.ems.services;

import com.ems.dtos.EmployeeDto;

import java.util.List;

public interface EmployeeService {
    EmployeeDto addEmployee(EmployeeDto employeeDto);
    EmployeeDto updateEmployeeDetails(Long id, EmployeeDto employeeDto);
    void deleteEmployee(Long id);
    List<EmployeeDto> getAllEmployees();
    EmployeeDto getEmployeeById(Long id);
}
