import { Task, Priority, Category } from './types';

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
  },
  {
    id: 'daily-3',
    title: 'Workout Session',
    category: 'daily',
    description: '30 minutes of cardio and strength training',
    date: createDate(0, 18, 0), // Today 6:00 PM
    completed: false,
    priority: 'purple',
    createdAt: createDate(-10, 10, 0),
  },
  {
    id: 'daily-4',
    title: 'Read Book',
    category: 'daily',
    description: 'Read at least 20 pages of current book',
    date: createDate(0, 21, 0), // Today 9:00 PM
    completed: false,
    priority: 'grey',
    createdAt: createDate(-15, 20, 0),
  },
  {
    id: 'daily-5',
    title: 'Prepare Tomorrow\'s Lunch',
    category: 'daily',
    description: 'Meal prep for tomorrow',
    date: createDate(0, 20, 0), // Today 8:00 PM
    completed: false,
    priority: 'gold',
    createdAt: createDate(-8, 19, 0),
  },
  {
    id: 'daily-6',
    title: 'Evening Journal',
    category: 'daily',
    description: 'Reflect on the day and write in journal',
    date: createDate(0, 22, 0), // Today 10:00 PM
    completed: false,
    priority: 'grey',
    createdAt: createDate(-12, 21, 0),
  },
  {
    id: 'daily-7',
    title: 'Water Plants',
    category: 'daily',
    description: 'Water indoor plants and check for pests',
    date: createDate(0, 19, 0), // Today 7:00 PM
    completed: false,
    priority: 'grey',
    createdAt: createDate(-20, 18, 0),
  },
  {
    id: 'daily-8',
    title: 'Language Practice',
    category: 'daily',
    description: '15 minutes of Spanish practice with app',
    date: createDate(0, 12, 0), // Today 12:00 PM
    completed: true,
    priority: 'gold',
    createdAt: createDate(-25, 13, 0),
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
  },
  {
    id: 'errand-3',
    title: 'Car Maintenance',
    category: 'errands',
    description: 'Oil change and tire rotation at AutoCare Center',
    date: createDate(2, 9, 0), // 2 days from now 9:00 AM
    completed: false,
    priority: 'gold',
    createdAt: createDate(-7, 16, 0),
  },
  {
    id: 'errand-4',
    title: 'Bank Visit',
    category: 'errands',
    description: 'Deposit checks and update account information',
    date: createDate(1, 13, 0), // Tomorrow 1:00 PM
    completed: false,
    priority: 'gold',
    createdAt: createDate(-5, 11, 0),
  },
  {
    id: 'errand-5',
    title: 'Post Office',
    category: 'errands',
    description: 'Send package to family and buy stamps',
    date: createDate(3, 15, 0), // 3 days from now 3:00 PM
    completed: true,
    priority: 'grey',
    createdAt: createDate(-10, 10, 0),
  },
  {
    id: 'errand-6',
    title: 'Library Book Return',
    category: 'errands',
    description: 'Return borrowed books before due date',
    date: createDate(4, 16, 0), // 4 days from now 4:00 PM
    completed: false,
    priority: 'grey',
    createdAt: createDate(-18, 12, 0),
  },
  {
    id: 'errand-7',
    title: 'Hardware Store',
    category: 'errands',
    description: 'Buy tools for home repair project - hammer, nails, paint',
    date: createDate(7, 11, 0), // 7 days from now 11:00 AM
    completed: false,
    priority: 'grey',
    createdAt: createDate(-9, 15, 0),
  },
  {
    id: 'errand-8',
    title: 'DMV Appointment',
    category: 'errands',
    description: 'Renew driver\'s license - bring ID and proof of address',
    date: createDate(14, 8, 0), // 14 days from now 8:00 AM
    completed: false,
    priority: 'purple',
    createdAt: createDate(-30, 9, 0),
  },
  {
    id: 'errand-9',
    title: 'Dry Cleaning',
    category: 'errands',
    description: 'Pick up winter coats and suits',
    date: createDate(1, 17, 0), // Tomorrow 5:00 PM
    completed: false,
    priority: 'gold',
    createdAt: createDate(-3, 16, 0),
  },
  {
    id: 'errand-10',
    title: 'Pharmacy',
    category: 'errands',
    description: 'Pick up prescription and buy vitamins',
    date: createDate(0, 18, 30), // Today 6:30 PM
    completed: true,
    priority: 'purple',
    createdAt: createDate(-1, 17, 0),
  },
  {
    id: 'errand-11',
    title: 'Pet Store',
    category: 'errands',
    description: 'Buy dog food, treats, and new toy',
    date: createDate(5, 10, 0), // 5 days from now 10:00 AM
    completed: false,
    priority: 'grey',
    createdAt: createDate(-12, 14, 0),
  },
  {
    id: 'errand-12',
    title: 'Electronics Store',
    category: 'errands',
    description: 'Buy new headphones and phone charger',
    date: createDate(3, 14, 0), // 3 days from now 2:00 PM
    completed: false,
    priority: 'gold',
    createdAt: createDate(-6, 13, 0),
  },
  // Add past due errands for testing
  {
    id: 'errand-13',
    title: 'Pay Electricity Bill',
    category: 'errands',
    description: 'Pay monthly electricity bill before late fee',
    date: createDate(-2, 17, 0), // 2 days ago 5:00 PM - PAST DUE
    completed: false,
    priority: 'purple',
    createdAt: createDate(-10, 9, 0),
  },
  {
    id: 'errand-14',
    title: 'Return Online Purchase',
    category: 'errands',
    description: 'Return shoes that didnt fit - free return expires soon',
    date: createDate(-1, 12, 0), // Yesterday 12:00 PM - PAST DUE
    completed: false,
    priority: 'gold',
    createdAt: createDate(-8, 14, 0),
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