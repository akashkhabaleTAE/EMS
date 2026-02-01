package com.ems.controllers;

import com.ems.dtos.EmployeeDto;
import com.ems.services.EmployeeService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.jetbrains.annotations.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(value = "http://localhost:3000/")
@RestController
@AllArgsConstructor
@RequestMapping("/api/employees")
public class EmployeeController
{
    private EmployeeService employeeService;

    // Build Add Employee REST API
    @PostMapping
    public ResponseEntity<@NotNull EmployeeDto> addEmployee(@Valid @RequestBody EmployeeDto employeeDto){
        final EmployeeDto responseDto = this.employeeService.addEmployee(employeeDto);
        return new ResponseEntity<>(responseDto, HttpStatus.CREATED);
    }

    // Build Get Employee REST API
    @GetMapping("/{id}")
    public ResponseEntity<@NotNull EmployeeDto> getEmployee(@PathVariable("id") Long id){
        final EmployeeDto responseDto = this.employeeService.getEmployeeById(id);
        return ResponseEntity.ok(responseDto);
    }

    // Build Get All Employees REST API
    @GetMapping
    public ResponseEntity<@NotNull List<EmployeeDto>> getAllEmployees(){
        final List<EmployeeDto> responseDto = this.employeeService.getAllEmployees();
        return ResponseEntity.ok(responseDto);
    }

    // Build Update Employee Details REST API
    @PutMapping("/{id}")
    public ResponseEntity<@NotNull EmployeeDto> updateEmployeeDetails(@Valid @PathVariable("id") Long id, @RequestBody EmployeeDto employeeDto){
        final EmployeeDto responseDto = this.employeeService.updateEmployeeDetails(id, employeeDto);
        return ResponseEntity.ok(responseDto);
    }

    // Build Delete Employee REST API
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEmployee(@PathVariable("id") Long id){
        this.employeeService.deleteEmployee(id);
        return ResponseEntity.ok("Employee with id: " + id + " deleted.");
    }
}
