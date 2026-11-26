
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { CreateTaskRequest, Task, TaskStatus, AssignSpecialistRequest} from '../../../models/task.model';

export interface TaskFilters {
  projectId?: number;
  status?: TaskStatus;
  direction?: 'ASC' | 'DESC';
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly apiUrl = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient) {}

  getTasks(filters: TaskFilters = {}): Observable<Task[]> {
    let params = new HttpParams();

    if (filters.projectId !== undefined) {
      params = params.set('projectId', filters.projectId);
    }

    if (filters.status) {
      params = params.set('status', filters.status);
    }

    if (filters.direction) {
      params = params.set('direction', filters.direction);
    }

    return this.http.get<Task[]>(this.apiUrl, { params });
  }

    updateTaskStatus(taskId: number,status: TaskStatus): Observable<Task> {
    return this.http.patch<Task>(
      `${this.apiUrl}/${taskId}/status`,
      { status }
    );
  }

    createTask(dto: CreateTaskRequest): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, dto);
  }

    assignSpecialist(
    taskId: number,
    specialistId: number): Observable<Task> {
    const dto: AssignSpecialistRequest = { specialistId };

    return this.http.patch<Task>(
      `${this.apiUrl}/${taskId}/assignee`,
      dto
    );
  }
}
