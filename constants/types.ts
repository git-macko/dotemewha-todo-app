export type Priority = 'grey' | 'gold' | 'purple';
export type Category = 'daily' | 'errands';
export type FilterType = 'all' | 'upcoming' | 'completed' | 'priority';
export type Recurrence = 'once'| 'weekly' | 'monthly' | 'yearly';

export interface Task {
  id: string;
  title: string;
  category: Category;
  description: string;
  date: Date;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  recurrence: Recurrence;
  next_occurrence?: string;
}

export interface CardProps {
  title: string;
  progression: number;
  completed: number;
  total: number;
  color?: string;
}

// Add these new interfaces for better type safety
export interface TaskFormData {
  title: string;
  category: Category;
  description: string;
  date: Date;
  priority: Priority;
  recurrence?: Recurrence;
}

export interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
}

export interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export interface TasksContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  getTaskById: (id: string) => Task | undefined;
}