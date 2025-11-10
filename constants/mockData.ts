import { Category, Priority, Task } from './types';

// Helper function to create dates with more variety
const createDate = (daysFromNow: number, hours: number, minutes: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  date.setHours(hours, minutes, 0, 0);
  return date;
};

// Mock data for Daily Routines - ALL use today's date (daysFromNow = 0)
export const mockDailyRoutines: Task[] = [
  {
    id: 'daily-1',
    title: 'Morning Meditation',
    category: 'daily',
    description: '15 minutes of mindfulness meditation to start the day',
    date: createDate(0, 7, 0), // Today 7:00 AM
    completed: true,
    priority: 'purple',
    createdAt: createDate(-5, 8, 0),
    recurrence: 'once'
  },
  {
    id: 'daily-2',
    title: 'Breakfast & Planning',
    category: 'daily',
    description: 'Healthy breakfast and plan the day ahead',
    date: createDate(0, 8, 30), // Today 8:30 AM
    completed: true,
    priority: 'gold',
    createdAt: createDate(-7, 9, 0),
    recurrence: 'once'
  },
  
];

// Mock data for Errands - Various future dates
export const mockErrands: Task[] = [
  {
    id: 'errand-1',
    title: 'Grocery Shopping',
    category: 'errands',
    description: 'Buy groceries for the week - milk, eggs, vegetables, fruits, bread',
    date: createDate(0, 16, 0), // Today 4:00 PM
    completed: false,
    priority: 'purple',
    createdAt: createDate(-2, 14, 0),
    recurrence: 'once'
  },
  {
    id: 'errand-2',
    title: 'Doctor Appointment',
    category: 'errands',
    description: 'Annual checkup with Dr. Smith at Main Street Clinic',
    date: createDate(1, 14, 30), // Tomorrow 2:30 PM
    completed: false,
    priority: 'purple',
    createdAt: createDate(-14, 9, 0),
    recurrence: 'once'
  },
  
];

// Combine all mock tasks
export const mockTasks: Task[] = [
  ...mockDailyRoutines,
  ...mockErrands,
];

// Helper function to get tasks by category
export const getTasksByCategory = (category: Category): Task[] => {
  return mockTasks.filter(task => task.category === category);
};

// Helper function to get tasks by priority
export const getTasksByPriority = (priority: Priority): Task[] => {
  return mockTasks.filter(task => task.priority === priority);
};

// Helper function to get completed tasks
export const getCompletedTasks = (): Task[] => {
  return mockTasks.filter(task => task.completed);
};

// Helper function to get upcoming tasks
export const getUpcomingTasks = (): Task[] => {
  return mockTasks.filter(task => !task.completed);
};