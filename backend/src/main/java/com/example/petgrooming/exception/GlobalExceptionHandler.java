package com.example.petgrooming.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.util.HashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> handleDataIntegrityViolation(DataIntegrityViolationException ex) {
        Map<String, String> response = new HashMap<>();
        String message = ex.getMostSpecificCause().getMessage();

        if (message.contains("PUBLIC.CUSTOMERS(EMAIL)")) {
            response.put("error", "Email already exists");
            return new ResponseEntity<>(response, HttpStatus.CONFLICT); // 409
        } else if (message.contains("NULL not allowed")) {
            response.put("error", "Missing required fields");
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST); // 400
        }

        response.put("error", "Database error: " + message);
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
