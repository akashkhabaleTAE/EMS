package com.ems.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Entity
@Table(name = "employees")
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Builder
@Getter
@Setter
public class Employee
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name")
    @NotBlank(message = "First Name is required!")
    @Size(min = 2, max = 20, message = "First Name must be between 3 to 20 letters!")
    private String firstName;

    @Column(name = "last_name")
    @NotBlank(message = "Last Name is required!")
    @Size(min = 2, max = 20, message = "Last Name must be between 3 to 20 letters!")
    private String lastName;

    @Column(name = "email_id", nullable = false, unique = true)
    @NotBlank(message = "Email is required!")
    @Email(message = "Provide a valid Email!")
    private String email;
}
