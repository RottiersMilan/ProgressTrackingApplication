import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ElectricTodoRequest, ElectricTodoResponse } from '../../models/models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ElectricTodo {
  private apiUrl = 'http://localhost:8080/api/electric-todos';

  constructor(private http: HttpClient) {}

  getAllTodos(): Observable<ElectricTodoResponse[]> {
    return this.http.get<ElectricTodoResponse[]>(this.apiUrl);
  }

  addTodo(songId: number, link: string): Observable<ElectricTodoResponse> {

    const request: ElectricTodoRequest = {
      songId: songId,
      link: link
    };

    return this.http.post<ElectricTodoResponse>(
      this.apiUrl,
      request
    );
  }

  deleteTodo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTodoById(id: number): Observable<ElectricTodoResponse> {
  return this.http.get<ElectricTodoResponse>(`${this.apiUrl}/${id}`);
}
}
