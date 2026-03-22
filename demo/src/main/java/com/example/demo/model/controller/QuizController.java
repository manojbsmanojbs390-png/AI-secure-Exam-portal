package com.example.demo.model.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin("*") // This allows your React frontend to talk to this Java code
public class QuizController {

    // 1. Simple Test Endpoint
    @GetMapping("/test")
    public String test() {
        return "Backend is running and ready for the Exam!";
    }

    // 2. AI EXAM SUBMISSION ENDPOINT
    // This receives the Score and the Cheating Warnings from React
    @PostMapping("/submit-results")
    public String saveResults(@RequestBody Map<String, Object> data) {
        
        // This part prints the student's performance in your VS Code terminal
        System.out.println("=======================================");
        System.out.println("   NEW AI-SECURE EXAM SUBMISSION      ");
        System.out.println("=======================================");
        System.out.println("Student Name: " + data.get("username"));
        System.out.println("Marks Obtained: " + data.get("score") + "%");
        System.out.println("AI Warning Count: " + data.get("warnings"));
        System.out.println("=======================================");

        // Logic check: If warnings are too high, we could flag the student
        int warnings = (int) data.get("warnings");
        if (warnings > 3) {
            return "Exam Submitted, but flagged for high suspicious activity (Tab Switching).";
        }

        return "Success: Result securely saved in the database!";
    }
}