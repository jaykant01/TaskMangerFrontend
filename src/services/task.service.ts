import { Injectable } from '@angular/core';
import {environment} from '../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CompleteTaskDto, CreateTaskDto, Task, UpdateTaskDto} from '../app/models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  private baseUrl = `${environment.apiUrl}/Task`;

  constructor(private http: HttpClient) {}

  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.baseUrl);
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.baseUrl}/${id}`);
  }

  createTask(dto: CreateTaskDto): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, dto);
  }

  updateTask(id: number, dto: UpdateTaskDto): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/${id}`, dto);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  markComplete(id: number, dto: CompleteTaskDto): Observable<Task> {
    return this.http.patch<Task>(`${this.baseUrl}/${id}/complete`, dto);
  }
}
