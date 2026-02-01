package com.ems.services;

import com.ems.dtos.EmployeeDto;
import com.ems.dtos.EmployeeMapper;
import com.ems.exceptions.ResourceNotFoundException;
import com.ems.repositories.EmployeeRepository;
import com.ems.entities.Employee;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static com.ems.dtos.EmployeeMapper.mapToEntity;
import static com.ems.dtos.EmployeeMapper.mapToDto;

@Service
@AllArgsConstructor
public class EmployeeServiceIMpl implements EmployeeService
{
    private EmployeeRepository employeeRepository;

    // Add Employee
    @Override
    public EmployeeDto addEmployee(EmployeeDto employeeDto) {
        final Employee employee = mapToEntity(employeeDto);
        final Employee savedEmployee = this.employeeRepository.save(employee);
        return mapToDto(savedEmployee);
    }

    // Update Employee Details
    @Override
    public EmployeeDto updateEmployeeDetails(Long id,EmployeeDto employeeDto) {
        final Employee existingEmployee = this.employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee with given id: " + employeeDto.getId() + " not found!"));
        existingEmployee.setFirstName(employeeDto.getFirstName());
        existingEmployee.setLastName(employeeDto.getLastName());
        existingEmployee.setEmail(employeeDto.getEmail());
        final Employee savedEmployee = this.employeeRepository.save(existingEmployee);
        return mapToDto(savedEmployee);
    }

    // Delete Employee By Id
    @Override
    public void deleteEmployee(Long id) {
        this.employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee with id: " + id  + " does not exist!"));
        this.employeeRepository.deleteById(id);
    }

    // Get All Employees
    @Override
    public List<EmployeeDto> getAllEmployees() {
        return this.employeeRepository.findAll()
                .stream()
                .map(EmployeeMapper::mapToDto)
                .collect(Collectors.toList());
    }

    // Get Employee By ID
    @Override
    public EmployeeDto getEmployeeById(Long id) {
        final Employee employee = this.employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee with id: " + id + " not found!"));
        return mapToDto(employee);
    }
}
