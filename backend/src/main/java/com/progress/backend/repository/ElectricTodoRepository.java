package com.progress.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.progress.backend.entity.ElectricTodo;

public interface ElectricTodoRepository extends JpaRepository<ElectricTodo, Long> {

    
}