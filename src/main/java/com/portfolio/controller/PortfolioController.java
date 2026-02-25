package com.portfolio.controller;

import com.portfolio.model.ContactMessage;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@Controller
public class PortfolioController {

    // ── Main Portfolio Page ──────────────────────────────────────
    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("contactMessage", new ContactMessage());
        return "index";
    }

    // ── Contact Form REST Endpoint ───────────────────────────────
    @PostMapping("/api/contact")
    @ResponseBody
    public ResponseEntity<Map<String, String>> handleContact(
            @Valid @RequestBody ContactMessage contact,
            BindingResult result) {

        Map<String, String> response = new HashMap<>();

        if (result.hasErrors()) {
            response.put("status", "error");
            response.put("message", "Please fill all required fields correctly.");
            return ResponseEntity.badRequest().body(response);
        }

        // TODO: Integrate email sending or save to DB here
        System.out.println("📩 New Contact: " + contact.getName() + " | " + contact.getEmail());

        response.put("status", "success");
        response.put("message", "Thanks " + contact.getName() + "! Your message has been received.");
        return ResponseEntity.ok(response);
    }

    // ── Projects API ─────────────────────────────────────────────
    @GetMapping("/api/projects")
    @ResponseBody
    public ResponseEntity<?> getProjects() {
        var projects = java.util.List.of(
            Map.of(
                "id", 1,
                "title", "Startup Idea Validator",
                "description", "AI-powered platform to validate startup ideas using Gemini API, Spring Boot backend and React frontend.",
                "tech", java.util.List.of("Spring Boot", "React", "Gemini AI", "PostgreSQL"),
                "github", "https://github.com",
                "demo", "#",
                "category", "AI"
            ),
            Map.of(
                "id", 2,
                "title", "E-Commerce Platform",
                "description", "Full-stack e-commerce solution with payment integration, inventory management and real-time analytics.",
                "tech", java.util.List.of("Spring Boot", "React", "MySQL", "Stripe"),
                "github", "https://github.com",
                "demo", "#",
                "category", "Web"
            ),
            Map.of(
                "id", 3,
                "title", "Task Management API",
                "description", "RESTful API with JWT authentication, role-based access control, and real-time notifications.",
                "tech", java.util.List.of("Spring Boot", "Spring Security", "JWT", "MongoDB"),
                "github", "https://github.com",
                "demo", "#",
                "category", "Backend"
            ),
            Map.of(
                "id", 4,
                "title", "Real-Time Chat App",
                "description", "WebSocket-based chat application with room support, file sharing, and message history.",
                "tech", java.util.List.of("Spring Boot", "WebSocket", "React", "Redis"),
                "github", "https://github.com",
                "demo", "#",
                "category", "Web"
            )
        );
        return ResponseEntity.ok(projects);
    }

    // ── Skills API ────────────────────────────────────────────────
    @GetMapping("/api/skills")
    @ResponseBody
    public ResponseEntity<?> getSkills() {
        var skills = java.util.List.of(
            Map.of("name", "Spring Boot", "level", 90, "category", "Backend"),
            Map.of("name", "Java", "level", 88, "category", "Backend"),
            Map.of("name", "React.js", "level", 82, "category", "Frontend"),
            Map.of("name", "REST APIs", "level", 92, "category", "Backend"),
            Map.of("name", "PostgreSQL", "level", 80, "category", "Database"),
            Map.of("name", "Docker", "level", 72, "category", "DevOps"),
            Map.of("name", "Gemini AI", "level", 75, "category", "AI/ML"),
            Map.of("name", "Git & GitHub", "level", 88, "category", "Tools")
        );
        return ResponseEntity.ok(skills);
    }
}
