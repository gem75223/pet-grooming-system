package com.example.petgrooming.repository;

import com.example.petgrooming.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    @Query("SELECT count(a) FROM Appointment a WHERE a.startTime < :endTime AND a.endTime > :startTime")
    long countOverlappingAppointments(@Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime);
}
