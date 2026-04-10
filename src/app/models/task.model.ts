export interface Task {
  taskId: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
  userId: number;
}


export interface CreateTaskDto {
  title: string;
  description: string;
  isCompleted?: boolean;
}


export interface UpdateTaskDto {
  title: string;
  description: string;
  isCompleted: boolean;
}


export interface CompleteTaskDto {
  isCompleted: boolean;
}
