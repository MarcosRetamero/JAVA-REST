package com.taskapi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Usamos un Record de Java: mas limpio, inmutable y sin necesidad de Lombok.
 */
public record TaskRequest(
    @NotBlank(message = "Title is required")
    @Size(min = 1, max = 150, message = "Title must be between 1 and 150 characters")
    String title,

    @Size(max = 500, message = "Description must be at most 500 characters")
    String description,

    boolean completed
) {}
