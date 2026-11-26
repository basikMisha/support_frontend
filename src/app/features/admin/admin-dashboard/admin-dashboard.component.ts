import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { DashboardStats } from '../../../models/dashboard.model';
import { DashboardService } from '../services/dashboard.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-admin-dashboard',
  imports: [BaseChartDirective],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

  doughnutChartType: 'doughnut' = 'doughnut';

  doughnutChartData: ChartData<'doughnut', number[], string> = {
    labels: ['Новые', 'В работе', 'Решено'],
    datasets: [
      {
        data: [0, 0, 0]
      }
    ]
  };

  doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  stats: DashboardStats | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.dashboardService.getStats().subscribe({
      next: (stats) => {
      this.stats = stats;

      this.doughnutChartData = {
        labels: ['Новые', 'В работе', 'Решено'],
        datasets: [
          {
            data: [
              stats.tasksByStatus.NEW,
              stats.tasksByStatus.IN_PROGRESS,
              stats.tasksByStatus.RESOLVED
            ]
          }
        ]
      };

      this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading dashboard stats:', error);
        this.errorMessage = 'Не удалось загрузить статистику';
        this.isLoading = false;
      }
    });
  }
  onLogout():void {
    this.authService.logout();
    this.router.navigate(['/'])
  }
}
