import { User, Project, TimesheetEntry } from '../types';

export const users: User[] = [
  {
    id: '1',
    email: 'admin@company.com',
    password: 'admin123',
    fullName: 'Admin User',
    role: 'admin',
  },
  {
    id: '2',
    email: 'john@company.com',
    password: 'john123',
    fullName: 'John Doe',
    role: 'employee',
  },
  {
    id: '3',
    email: 'jane@company.com',
    password: 'jane123',
    fullName: 'Jane Smith',
    role: 'employee',
  },
];

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'Website Redesign',
    description: 'Complete redesign of company website',
  },
  {
    id: 'p2',
    name: 'Mobile App Development',
    description: 'Native mobile app for iOS and Android',
  },
  {
    id: 'p3',
    name: 'API Integration',
    description: 'Third-party API integration project',
  },
  {
    id: 'p4',
    name: 'Database Migration',
    description: 'Migration from legacy database to new system',
  },
];

const getDateString = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

export const timesheetEntries: TimesheetEntry[] = [
  {
    id: 'e1',
    userId: '2',
    projectId: 'p1',
    date: getDateString(0),
    hoursWorked: 6,
    taskDescription: 'Implemented responsive navigation menu',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e2',
    userId: '2',
    projectId: 'p1',
    date: getDateString(1),
    hoursWorked: 8,
    taskDescription: 'Designed homepage layout and components',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e3',
    userId: '2',
    projectId: 'p2',
    date: getDateString(2),
    hoursWorked: 7,
    taskDescription: 'Created user authentication flow',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e4',
    userId: '2',
    projectId: 'p1',
    date: getDateString(3),
    hoursWorked: 6.5,
    taskDescription: 'Fixed CSS bugs and improved accessibility',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e5',
    userId: '2',
    projectId: 'p3',
    date: getDateString(4),
    hoursWorked: 5,
    taskDescription: 'Integrated payment gateway API',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e6',
    userId: '3',
    projectId: 'p2',
    date: getDateString(0),
    hoursWorked: 7,
    taskDescription: 'Developed user profile screen',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e7',
    userId: '3',
    projectId: 'p3',
    date: getDateString(1),
    hoursWorked: 8,
    taskDescription: 'Tested API endpoints and documented responses',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e8',
    userId: '3',
    projectId: 'p4',
    date: getDateString(2),
    hoursWorked: 6,
    taskDescription: 'Created database migration scripts',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e9',
    userId: '3',
    projectId: 'p2',
    date: getDateString(3),
    hoursWorked: 7.5,
    taskDescription: 'Implemented push notifications',
    status: 'rejected',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e10',
    userId: '3',
    projectId: 'p4',
    date: getDateString(4),
    hoursWorked: 8,
    taskDescription: 'Validated data integrity after migration',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
