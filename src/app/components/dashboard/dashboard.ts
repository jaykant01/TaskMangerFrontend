import {Component, OnInit} from '@angular/core';
import {CompleteTaskDto, CreateTaskDto, Task, UpdateTaskDto} from '../../models/task.model';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {TaskService} from '../../../services/task.service';
import {AuthService} from '../../../services/auth.service';
import {DatePipe, NgForOf, NgIf} from '@angular/common';
import {ChangeDetectorRef} from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [
    ReactiveFormsModule,
    NgIf,
    DatePipe,
    NgForOf
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  tasks: Task[] = [];
  loading = false;
  showTaskModal = false;
  isEditing = false;
  currentTaskId: number | null = null;
  taskForm: FormGroup;

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      isCompleted: [false]
    });
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.taskService.getAllTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading tasks', err);
        this.loading = false;
        alert('Failed to load tasks');
      }
    });
  }

  openCreateModal(): void {
    this.isEditing = false;
    this.currentTaskId = null;
    this.taskForm.reset({ isCompleted: false });
    this.showTaskModal = true;
    this.cdr.detectChanges();
  }

  openEditModal(task: Task): void {
    this.isEditing = true;
    this.currentTaskId = task.taskId;
    this.taskForm.patchValue({
      title: task.title,
      description: task.description,
      isCompleted: task.isCompleted
    });
    this.showTaskModal = true;
    this.cdr.detectChanges();
  }

  closeModal(): void {
    this.showTaskModal = false;
    this.taskForm.reset();
    this.cdr.detectChanges();
  }

  saveTask(): void {
    if (this.taskForm.invalid) return;

    if (this.isEditing && this.currentTaskId) {
      const updateDto: UpdateTaskDto = this.taskForm.value;
      this.taskService.updateTask(this.currentTaskId, updateDto).subscribe({
        next: (updatedTask) => {
          const index = this.tasks.findIndex(t => t.taskId === updatedTask.taskId);
          if (index !== -1) this.tasks[index] = updatedTask;
          this.closeModal();
          this.cdr.detectChanges();
        },
        error: (err) => alert('Update failed: ' + err.error?.message || err.message)
      });
    } else {
      const createDto: CreateTaskDto = {
        title: this.taskForm.value.title,
        description: this.taskForm.value.description,
        isCompleted: this.taskForm.value.isCompleted || false
      };
      this.taskService.createTask(createDto).subscribe({
        next: (newTask) => {
          this.tasks.unshift(newTask);
          this.closeModal();
          this.cdr.detectChanges();
        },
        error: (err) => alert('Create failed: ' + err.error?.message || err.message)
      });
    }
  }

  deleteTask(id: number): void {
    if (confirm('Delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.taskId !== id);
          this.cdr.detectChanges();
        },
        error: (err) => alert('Delete failed: ' + err.error?.message || err.message)
      });
    }
  }

  toggleComplete(task: Task): void {
    const newStatus = !task.isCompleted;
    const dto: CompleteTaskDto = { isCompleted: newStatus };
    this.taskService.markComplete(task.taskId, dto).subscribe({
      next: (updatedTask) => {
        const index = this.tasks.findIndex(t => t.taskId === updatedTask.taskId);
        if (index !== -1) this.tasks[index] = updatedTask;
        this.cdr.detectChanges();
      },
      error: (err) => alert('Failed to update status: ' + err.error?.message || err.message)
    });
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/signin';
  }
}
