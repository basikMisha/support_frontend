import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProjectService } from '../services/project.service';
import { Project } from '../../../models/project.model';

@Component({
  selector: 'app-project-management',
  imports: [FormsModule],
  templateUrl: './project-management.component.html',
  styleUrl: './project-management.component.css'
})
export class ProjectManagementComponent implements OnInit {

  projects: Project[] = [];

  projectName = '';
  projectDescription = '';

  isLoading = false;
  isCreating = false;

  errorMessage = '';
  successMessage = '';

  constructor(private projectService: ProjectService) {}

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

  createProject(): void {
    if (!this.projectName.trim()) {
      this.errorMessage = 'Введите название проекта';
      return;
    }

    this.isCreating = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.projectService.createProject({
      name: this.projectName.trim(),
      description: this.projectDescription.trim()
    }).subscribe({
      next: (project) => {
        this.projects.push(project);

        this.projectName = '';
        this.projectDescription = '';

        this.successMessage = 'Проект успешно создан';
        this.isCreating = false;
      },
      error: (error) => {
        console.error('Error creating project:', error);
        this.errorMessage = 'Не удалось создать проект';
        this.isCreating = false;
      }
    });
  }
}