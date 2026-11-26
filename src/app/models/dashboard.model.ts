export interface DashboardStats {
  totalTasks: number;
  tasksByStatus: {
    NEW: number;
    IN_PROGRESS: number;
    RESOLVED: number;
  };
}