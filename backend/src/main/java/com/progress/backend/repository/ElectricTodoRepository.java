package com.progress.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.progress.backend.entity.ElectricTodo;

public interface ElectricTodoRepository extends JpaRepository<ElectricTodo, Long> {

    List<ElectricTodo> findBySongId(Long songId);
}