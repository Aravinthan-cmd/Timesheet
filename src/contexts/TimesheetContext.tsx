import { createContext, useContext, useState, ReactNode } from 'react';
import { TimesheetEntry, Project, User, TimesheetContextType } from '../types';
import {
  users as seedUsers,
  projects as seedProjects,
  timesheetEntries as seedEntries,
} from '../data/seedData';

const TimesheetContext = createContext<TimesheetContextType | undefined>(
  undefined
);

export const TimesheetProvider = ({ children }: { children: ReactNode }) => {
  const [entries, setEntries] = useState<TimesheetEntry[]>(seedEntries);
  const [projects] = useState<Project[]>(seedProjects);
  const [users] = useState<User[]>(seedUsers);

  const addEntry = (
    entry: Omit<TimesheetEntry, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    const newEntry: TimesheetEntry = {
      ...entry,
      id: `e${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setEntries([newEntry, ...entries]);
  };

  const updateEntry = (id: string, updates: Partial<TimesheetEntry>) => {
    setEntries(
      entries.map((entry) =>
        entry.id === id
          ? { ...entry, ...updates, updatedAt: new Date().toISOString() }
          : entry
      )
    );
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const approveEntry = (id: string) => {
    updateEntry(id, { status: 'approved' });
  };

  const rejectEntry = (id: string) => {
    updateEntry(id, { status: 'rejected' });
  };

  return (
    <TimesheetContext.Provider
      value={{
        entries,
        projects,
        users,
        addEntry,
        updateEntry,
        deleteEntry,
        approveEntry,
        rejectEntry,
      }}
    >
      {children}
    </TimesheetContext.Provider>
  );
};

export const useTimesheet = () => {
  const context = useContext(TimesheetContext);
  if (context === undefined) {
    throw new Error('useTimesheet must be used within a TimesheetProvider');
  }
  return context;
};
