package com.progress.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.progress.backend.dto.TodoElectricRequestDTO;
import com.progress.backend.dto.TodoElectricResponseDTO;
import com.progress.backend.service.ElectricTodoService;

@RestController
@RequestMapping("/api/electric-todos")
@CrossOrigin(origins = "http://localhost:4200")
public class ElectricTodoController {
    
    private final ElectricTodoService electricTodoService;

    public ElectricTodoController(ElectricTodoService electricTodoService) {
        this.electricTodoService = electricTodoService;
    }

    @GetMapping
    public List<TodoElectricResponseDTO> getAllTodos() {
        return electricTodoService.getAllTodos();
    }

    @PostMapping
    public TodoElectricResponseDTO createTodo(
            @RequestBody TodoElectricRequestDTO dto) {

        
        return electricTodoService.createTodo(dto);
    }

    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id) {
        electricTodoService.deleteTodo(id);
    }
}
