package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity // This tells Spring to create a MySQL table
@Table(name = "users")
@Data // This automatically adds Getters and Setters
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String password;
    private String role; // "ADMIN" or "STUDENT"
}
