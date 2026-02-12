package com.example.petgrooming.controller;

import com.example.petgrooming.model.Appointment;
import com.example.petgrooming.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private com.example.petgrooming.repository.PetRepository petRepository;

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointmentById(@PathVariable Long id) {
        return appointmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody Appointment appointment) {
        if (appointment.getPet() == null || appointment.getPet().getId() == null) {
            return ResponseEntity.badRequest().body("{\"error\": \"Pet is required\"}");
        }

        // 1. Fetch Pet to get Size
        com.example.petgrooming.model.Pet pet = petRepository.findById(appointment.getPet().getId())
                .orElse(null);
        if (pet == null) {
            return ResponseEntity.badRequest().body("{\"error\": \"Pet not found\"}");
        }

        // 2. Calculate Duration
        int durationMinutes = 0;
        String serviceType = appointment.getServiceType();

        // Base Duration
        if ("Basic Bath".equalsIgnoreCase(serviceType)) {
            durationMinutes = 90;
        } else if ("Full Grooming".equalsIgnoreCase(serviceType)) {
            durationMinutes = 120;
        } else {
            // Default or other services
            durationMinutes = 30;
        }

        // Size Adjustment
        String size = pet.getSize(); // Small, Medium, Large
        if ("Medium".equalsIgnoreCase(size)) {
            durationMinutes += 30;
        } else if ("Large".equalsIgnoreCase(size)) {
            durationMinutes += 60;
        }
        // Small is +0

        // 3. Set EndTime
        appointment.setEndTime(appointment.getStartTime().plusMinutes(durationMinutes));

        // 4. Check Availability (Max 2 concurrent)
        long overlapping = appointmentRepository.countOverlappingAppointments(appointment.getStartTime(),
                appointment.getEndTime());
        if (overlapping >= 2) {
            return ResponseEntity.status(409).body("{\"error\": \"Time slot is full (Max 2 appointments)\"}");
        }

        Appointment saved = appointmentRepository.save(appointment);
        return ResponseEntity.ok(saved);
    }
}
