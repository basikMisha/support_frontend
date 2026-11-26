import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import { UserService } from '../services/user.service';
import { User, CreateUserRequest } from '../../../models/user.model';

@Component({
  selector: 'app-specialist-management',
  imports: [FormsModule],
  templateUrl: './specialist-management.component.html',
  styleUrl: './specialist-management.component.css'
})
export class SpecialistManagementComponent implements OnInit {

  specialists: User[] = [];

  specialist: CreateUserRequest = {
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  };

  isLoading = false;
  isSubmitting = false;

  successMessage = '';
  errorMessage = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadSpecialists();
  }

  loadSpecialists(): void {
    this.isLoading = true;

    this.userService.getSpecialists().subscribe({
      next: (specialists) => {
        this.specialists = specialists;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading specialists:', error);
        this.errorMessage = 'Не удалось загрузить специалистов';
        this.isLoading = false;
      }
    });
  }

  createSpecialist(form: NgForm): void {
  this.successMessage = '';
  this.errorMessage = '';
  this.isSubmitting = true;

  this.userService.createSpecialist(this.specialist).subscribe({
    next: (createdSpecialist) => {
      this.specialists.push(createdSpecialist);

      this.specialist = {
        username: '',
        email: '',
        password: '',
        firstName: '',
        lastName: ''
      };

      form.resetForm(this.specialist);

      this.successMessage = 'Специалист успешно создан';
      this.isSubmitting = false;
    },
    error: (error) => {
      console.error('Error creating specialist:', error);
      this.errorMessage = error.error?.message || 'Не удалось создать специалиста';
      this.isSubmitting = false;
    }
  });
}
}