import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { TaskService } from '../service/task.service';
import { ProjectService } from '../../projects/services/project.service';

import {
  TaskPriority,
  CreateTaskRequest
} from '../../../models/task.model';

import { Project } from '../../../models/project.model';

@Component({
  selector: 'app-task-create',
  imports: [FormsModule],
  templateUrl: './task-create.component.html',
  styleUrl: './task-create.component.css'
})
export class TaskCreateComponent implements OnInit {

  projects: Project[] = [];

  priorities = Object.values(TaskPriority);

  title = '';
  description = '';
  selectedProjectId: number | null = null;
  selectedPriority: TaskPriority = TaskPriority.MEDIUM;

  isLoading = false;
  isCreating = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private taskService: TaskService,
    private projectService: ProjectService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;

    this.projectService.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
        this.errorMessage = 'Не удалось загрузить проекты';
        this.isLoading = false;
      }
    });
  }

  createTask(): void {
    if (!this.title.trim() || !this.description.trim()) {
      this.errorMessage = 'Заполните название и описание задачи';
      return;
    }

    if (this.selectedProjectId === null) {
      this.errorMessage = 'Выберите проект';
      return;
    }

    const dto: CreateTaskRequest = {
      title: this.title.trim(),
      description: this.description.trim(),
      projectId: this.selectedProjectId,
      priority: this.selectedPriority
    };

    this.isCreating = true;
    this.errorMessage = '';

    this.taskService.createTask(dto).subscribe({
      next: () => {
        this.successMessage = 'Задача успешно создана';
        this.isCreating = false;

        this.router.navigate(['/tasks']);
      },
      error: (error) => {
        console.error('Error creating task:', error);
        this.errorMessage = 'Не удалось создать задачу';
        this.isCreating = false;
      }
    });
  }
}