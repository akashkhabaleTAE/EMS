package com.ems.dtos;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
@Builder
public class EmployeeDto
{
    private Long id;

    @NotBlank(message = "First Name is required!")
    @Size(min =  2, max = 20, message = "First Name must be between 3 to 20 letters!")
    private  String firstName;

    @NotBlank(message = "Last Name is required!")
    @Size(min = 2, max = 20, message = "Last Name must be between 3 to 20 letters!")
    private String lastName;

    @NotBlank(message = "Email is required!")
    @Email(message = "Provide a valid Email!")
    private String email;
}
