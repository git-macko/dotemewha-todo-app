import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Task } from '../constants/types';
import { mockTasks } from '../constants/mockData';
import { taskService } from '../services/taskService'; // Add taskService import

interface TasksContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  getTaskById: (id: string) => Task | undefined;
  refreshTasks: () => Promise<void>; // Add refresh function
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

interface TasksProviderProps {
  children: ReactNode;
}

export const TasksProvider: React.FC<TasksProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load tasks from Supabase on component mount
  useEffect(() => {
    loadTasksFromSupabase();
  }, []);

  // Load tasks from Supabase
  const loadTasksFromSupabase = async () => {
    try {
      setLoading(true);
      setError(null);
      const tasksData = await taskService.getTasks();
      setTasks(tasksData);
    } catch (err) {
      setError('Failed to load tasks from server');
      console.error('Error loading tasks:', err);
      // Fallback to mock data if Supabase fails
      setTasks(mockTasks);
    } finally {
      setLoading(false);
    }
  };

  // Refresh tasks manually
  const refreshTasks = async () => {
    await loadTasksFromSupabase();
  };

  const addTask = async (newTaskData: Omit<Task, 'id' | 'createdAt'>) => {
    try {
      setError(null);
      // Send to Supabase
      const newTask = await taskService.createTask(newTaskData);
      // Update local state
      setTasks(prev => [...prev, newTask]);
    } catch (err) {
      setError('Failed to add task');
      console.error('Error adding task:', err);
      throw err; // Re-throw to handle in component
    }
  };

  const toggleTask = async (id: string) => {
    try {
      setError(null);
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      // Update in Supabase
      await taskService.updateTask(id, { completed: !task.completed });
      // Update local state
      setTasks(prev =>
        prev.map(task =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    } catch (err) {
      setError('Failed to update task');
      console.error('Error toggling task:', err);
      // Revert local state on error
      setTasks(prev => prev.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      ));
    }
  };

  const deleteTask = async (id: string) => {
    try {
      setError(null);
      // Delete from Supabase
      await taskService.deleteTask(id);
      // Update local state
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
      throw err; // Re-throw to handle in component
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      setError(null);
      // Update in Supabase
      const updatedTask = await taskService.updateTask(id, updates);
      // Update local state
      setTasks(prev =>
        prev.map(task =>
          task.id === id ? updatedTask : task
        )
      );
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
      throw err; // Re-throw to handle in component
    }
  };

  const getTaskById = (id: string) => {
    return tasks.find(task => task.id === id);
  };

  return (
    <TasksContext.Provider value={{ 
      tasks, 
      loading,
      error,
      addTask, 
      toggleTask, 
      deleteTask, 
      updateTask,
      getTaskById,
      refreshTasks
    }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};