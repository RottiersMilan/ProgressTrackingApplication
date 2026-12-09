import { Component } from '@angular/core';
import { ElectricTodo } from '../../services/ElectricTodoService/electric-todo';
import { ElectricTodoResponse } from '../../models/models';

@Component({
  selector: 'app-todo-electric',
  imports: [],
  templateUrl: './todo-electric.html',
  styleUrl: './todo-electric.scss',
})
export class TodoElectric {
  todos: ElectricTodoResponse[] = [];
  
      constructor(private electricTodoService : ElectricTodo) { }
      
      ngOnInit(): void {
      this.electricTodoService.getAllTodos().subscribe({
        next: (data) => {
          this.todos = data;
        },
        error: (error) => console.error('Error fetching songs:', error)
      });
    }
    
      deleteTodo(id: number) {
      if (confirm('Ben je zeker dat je deze todo wilt verwijderen?')) {
        this.electricTodoService.deleteTodo(id).subscribe({
          next: () => {
            this.todos = this.todos.filter(todo => todo.id !== id);
          },
          error: (error) => console.error('Error deleting todo:', error)
        });
      }
    }
}
