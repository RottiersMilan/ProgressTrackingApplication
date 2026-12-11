package com.progress.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.progress.backend.entity.AcousticTodo;

public interface AcousticTodoRepository extends JpaRepository<AcousticTodo, Long> {

    List<AcousticTodo> findBySongId(Long songId);
}