export interface User {
  id: string;
  email: string;
  password: string;
  fullName: string;
  role: 'admin' | 'employee';
}

export interface Project {
  id: string;
  name: string;
  description: string;
}

export interface TimesheetEntry {
  id: string;
  userId: string;
  projectId: string;
  date: string;
  hoursWorked: number;
  taskDescription: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export interface TimesheetContextType {
  entries: TimesheetEntry[];
  projects: Project[];
  users: User[];
  addEntry: (entry: Omit<TimesheetEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEntry: (id: string, updates: Partial<TimesheetEntry>) => void;
  deleteEntry: (id: string) => void;
  approveEntry: (id: string) => void;
  rejectEntry: (id: string) => void;
}
