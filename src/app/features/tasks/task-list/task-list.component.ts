import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { TaskFilters, TaskService } from '../service/task.service';
import { Task, TaskStatus } from '../../../models/task.model';
import { DatePipe } from '@angular/common';
import { ProjectService } from '../../projects/services/project.service';
import { Project } from '../../../models/project.model';
import { User } from '../../../models/user.model';
import { UserService } from '../../users/services/user.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-task-list',
  imports: [FormsModule, DatePipe],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];
  isLoading = false;
  errorMessage = '';

  statuses = Object.values(TaskStatus);
  selectedStatus: TaskStatus | '' = '';
  selectedDirection: 'ASC' | 'DESC' = 'DESC';

  projects: Project[] = [];
  selectedProjectId: number | '' = '';

  isAdmin = false;
  specialists: User[] = [];

  constructor(
    private taskService: TaskService,
    private projectService: ProjectService,
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadTasks();
    this.loadProjects();
    this.isAdmin = this.authService.getUserRole() === 'ROLE_ADMIN';

  if (this.isAdmin) {
    this.loadSpecialists();
  }
  }

 applyFilters(): void {
  this.loadTasks({
    projectId: this.selectedProjectId === ''
      ? undefined
      : this.selectedProjectId,
    status: this.selectedStatus || undefined,
    direction: this.selectedDirection
  });
}

  loadTasks(filters: TaskFilters = {}): void {
  this.isLoading = true;
  this.errorMessage = '';

  this.taskService.getTasks(filters).subscribe({
    next: (tasks) => {
      this.tasks = tasks;
      this.isLoading = false;
    },
    error: (error) => {
      console.error('Error loading tasks:', error);
      this.errorMessage = 'Не удалось загрузить задачи';
      this.isLoading = false;
    }
  });
}
loadProjects(): void {
  this.projectService.getProjects().subscribe({
    next: (projects) => {
      this.projects = projects;
    },
    error: (error) => {
      console.error('Error loading projects:', error);
    }
  });
}

loadSpecialists(): void {
  this.userService.getSpecialists().subscribe({
    next: (specialists) => {
      this.specialists = specialists;
    },
    error: (error) => {
      console.error('Error loading specialists:', error);
      this.errorMessage = 'Не удалось загрузить список специалистов';
    }
  });
}

assignSpecialist(task: Task, specialistId: number): void {
  if (task.userId === specialistId) {
    return;
  }

  this.taskService.assignSpecialist(task.id, specialistId).subscribe({
    next: (updatedTask) => {
      task.userId = updatedTask.userId;
      task.userUsername = updatedTask.userUsername;
    },
    error: (error) => {
      console.error('Error assigning specialist:', error);
      this.errorMessage = 'Не удалось назначить специалиста';
    }
  });
}

  updateStatus(task: Task, status: TaskStatus): void {
  if (task.status === status) {
    return;
  }

  this.taskService.updateTaskStatus(task.id, status).subscribe({
    next: (updatedTask) => {
      task.status = updatedTask.status;
    },
    error: (error) => {
      console.error('Error updating task status:', error);
      this.errorMessage = 'Не удалось изменить статус задачи';
    }
  });
}
}
