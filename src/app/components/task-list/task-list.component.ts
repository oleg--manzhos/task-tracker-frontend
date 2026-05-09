import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Input() loading = false;
  @Output() statusChange = new EventEmitter<{ task: Task; status: TaskStatus }>();
  @Output() deleteTask = new EventEmitter<Task>();

  statusLabel(status: TaskStatus | undefined): string {
    if (!status) {
      return 'UNKNOWN';
    }
    return status.replace('_', ' ');
  }

  trackByTaskId(_: number, task: Task): number {
    return task.id;
  }
}
