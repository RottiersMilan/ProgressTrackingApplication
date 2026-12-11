import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AcousticTodoService } from '../../services/AcousticTodoService/acoustic-todo';
import { AcousticTodoResponse } from '../../models/models';

@Component({
  selector: 'app-acoustic-todo-detail',
  imports: [],
  templateUrl: './acoustic-todo-detail.html',
  styleUrl: './acoustic-todo-detail.scss',
})
export class AcousticTodoDetail implements OnInit {

  todoId: number = 0;
  acousticTodo?: AcousticTodoResponse;

  constructor(
    private route: ActivatedRoute,
    private acousticTodoService: AcousticTodoService
  ) {}

  ngOnInit(): void {
    this.todoId = Number(this.route.snapshot.paramMap.get('id'));

    this.acousticTodoService.getTodoById(this.todoId).subscribe({
      next: (data) => {
        this.acousticTodo = data;
      },
      error: (error) => console.error('Error fetching acoustic todo:', error)
    });
  }
}