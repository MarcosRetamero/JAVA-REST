package com.taskapi.service;

import com.taskapi.dto.TaskRequest;
import com.taskapi.dto.TaskResponse;

import java.util.List;

/**
 * Service contract for Task operations.
 * Keeping an interface here (Interface Segregation / Open-Closed) allows:
 *  - easy mocking in unit tests
 *  - swap implementations (e.g., add caching) without touching the controller
 */
public interface TaskService {

    List<TaskResponse> getAllTasks();

    TaskResponse getTaskById(Long id);

    TaskResponse createTask(TaskRequest request);

    TaskResponse updateTask(Long id, TaskRequest request);

    void deleteTask(Long id);
}
