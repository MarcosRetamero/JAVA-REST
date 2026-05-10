package com.taskapi.repository;

import com.taskapi.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    /**
     * Find all tasks filtered by completion status, ordered by creation date descending.
     */
    List<Task> findByCompletedOrderByCreatedAtDesc(boolean completed);
}
