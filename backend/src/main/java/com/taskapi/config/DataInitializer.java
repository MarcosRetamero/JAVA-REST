package com.taskapi.config;

import com.taskapi.model.Task;
import com.taskapi.repository.TaskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final TaskRepository taskRepository;

    public DataInitializer(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Override
    public void run(String... args) {
        if (taskRepository.count() > 0) return;

        taskRepository.save(new Task("Set up Spring Boot project", "Initialize Maven project", true));
        taskRepository.save(new Task("Build REST Controller", "Implement CRUD endpoints", true));
        taskRepository.save(new Task("Build React frontend", "Create task list UI", false));
        taskRepository.save(new Task("Write unit tests", "Cover service layer", false));

        System.out.println("✅ Seed data loaded — 4 tasks created");
    }
}
