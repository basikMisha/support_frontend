
import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard/admin-dashboard.component';
import { SpecialistDashboardComponent } from './features/specialist/specialist-dashboard/specialist-dashboard.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { TaskListComponent } from './features/tasks/task-list/task-list.component';
import { ProjectManagementComponent } from './features/projects/project-management/project-management.component';
import { TaskCreateComponent } from './features/tasks/task-create/task-create.component';
import { SpecialistManagementComponent } from './features/users/specialist-management/specialist-management.component';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
    canActivate: [guestGuard]
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivateChild: [authGuard],
    children: [
      {
        path: 'admin',
        component: AdminDashboardComponent,
        data: {
          roles: ['ROLE_ADMIN']
        }
      },
      {
        path: 'specialist',
        component: SpecialistDashboardComponent,
        data: {
          roles: ['ROLE_SPECIALIST']
        }
      },
      {
        path: 'tasks',
        component: TaskListComponent,
        data: {
          roles: ['ROLE_ADMIN', 'ROLE_SPECIALIST']
        }
      },
      {
        path: 'projects',
        component: ProjectManagementComponent,
        data: {
          roles: ['ROLE_ADMIN']
        }
      },
      {
        path: 'tasks/create',
        component: TaskCreateComponent,
        data: {
          roles: ['ROLE_ADMIN']
        }
      },
      {
        path: 'specialists',
        component: SpecialistManagementComponent,
        data: { roles: ['ROLE_ADMIN'] }
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
