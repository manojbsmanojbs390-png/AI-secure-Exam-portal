package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 1000) // Allows long questions
    private String content;

    private String option1;
    private String option2;
    private String option3;
    private String option4;
    private String answer; // The correct option
}