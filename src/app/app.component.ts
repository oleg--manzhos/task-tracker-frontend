import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { CreateTaskRequest, Task, TaskStatus } from './models/task.model';
import { TaskApiService } from './services/task-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  tasks: Task[] = [];
  loading = false;
  errorMessage = '';
  lastRequest = 'Open DevTools → Network, then create or update a task.';

  constructor(private readonly taskApi: TaskApiService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.errorMessage = '';
    this.lastRequest = 'GET /api/tasks';

    this.taskApi.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = [...tasks].reverse();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Could not load tasks. Is the Spring Boot backend running on http://localhost:8080?';
      }
    });
  }

  createTask(payload: CreateTaskRequest): void {
    this.errorMessage = '';
    this.lastRequest = 'POST /api/tasks';

    this.taskApi.createTask(payload).subscribe({
      next: (created) => {
        this.tasks = [created, ...this.tasks];
      },
      error: () => {
        this.errorMessage = 'Could not create task. Check backend logs and the request payload in DevTools.';
      }
    });
  }

  changeStatus(event: { task: Task; status: TaskStatus }): void {
    this.errorMessage = '';

    const payload = {
      title: event.task.title,
      description: event.task.description,
      status: event.status
    };

    this.lastRequest = `PUT /api/tasks/${event.task.id}`;

    this.taskApi.updateTask(event.task.id, payload).subscribe({
      next: (updated) => {
        this.tasks = this.tasks.map((task) => task.id === updated.id ? updated : task);
      },
      error: () => {
        this.errorMessage = 'Could not update task status. Check that PUT /api/tasks/{id} exists on the backend.';
      }
    });
  }

  deleteTask(task: Task): void {
    this.errorMessage = '';
    this.lastRequest = `DELETE /api/tasks/${task.id}`;

    this.taskApi.deleteTask(task.id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((item) => item.id !== task.id);
      },
      error: () => {
        this.errorMessage = 'Could not delete task.';
      }
    });
  }
}
