import { Component } from '@angular/core';
import { AcousticTodoResponse } from '../../models/models';
import { AcousticTodoService } from '../../services/AcousticTodoService/acoustic-todo';

@Component({
  selector: 'app-todo-acoustic',
  imports: [],
  templateUrl: './todo-acoustic.html',
  styleUrl: './todo-acoustic.scss',
})
export class TodoAcoustic {
    todos: AcousticTodoResponse[] = [];

    constructor(private acousticTodoService: AcousticTodoService) { }
    
    ngOnInit(): void {
    this.acousticTodoService.getAllTodos().subscribe({
      next: (data) => {
        this.todos = data;
      },
      error: (error) => console.error('Error fetching songs:', error)
    });
  }
  
    deleteTodo(id: number) {
    if (confirm('Ben je zeker dat je deze todo wilt verwijderen?')) {
      this.acousticTodoService.deleteTodo(id).subscribe({
        next: () => {
          this.todos = this.todos.filter(todo => todo.id !== id);
        },
        error: (error) => console.error('Error deleting todo:', error)
      });
    }
  }
}
