package com.example.petgrooming;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Collections;
import java.util.Map;

@SpringBootApplication
@RestController
public class PetGroomingApplication {

    public static void main(String[] args) {
        SpringApplication.run(PetGroomingApplication.class, args);
    }

    @GetMapping("/")
    public Map<String, String> hello() {
        return Collections.singletonMap("message", "Welcome to Pet Grooming Appointment System API (Java)");
    }
}
