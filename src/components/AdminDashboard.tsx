import { useMemo, useState } from 'react';
import { useTimesheet } from '../contexts/TimesheetContext';
import {
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter,
} from 'lucide-react';

export const AdminDashboard = () => {
  const { entries, projects, users, approveEntry, rejectEntry } =
    useTimesheet();
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<string>('all');

  const employeeUsers = useMemo(
    () => users.filter((u) => u.role === 'employee'),
    [users] 
  );

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesEmployee =
        selectedEmployee === 'all' || entry.userId === selectedEmployee;
      const matchesProject =
        selectedProject === 'all' || entry.projectId === selectedProject;
      return matchesEmployee && matchesProject;
    });
  }, [entries, selectedEmployee, selectedProject]);

  const stats = useMemo(() => {
    const totalHours = filteredEntries.reduce(
      (sum, e) => sum + e.hoursWorked,
      0
    );
    const approvedHours = filteredEntries
      .filter((e) => e.status === 'approved')
      .reduce((sum, e) => sum + e.hoursWorked, 0);
    const pendingCount = filteredEntries.filter(
      (e) => e.status === 'pending'
    ).length;

    return { totalHours, approvedHours, pendingCount };
  }, [filteredEntries]);

  const pendingEntries = useMemo(
    () => filteredEntries.filter((e) => e.status === 'pending'),
    [filteredEntries]
  );

  const getStatusBadge = (status: string) => {
    const styles = {
      approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  const getUserName = (userId: string) => {
    return users.find((u) => u.id === userId)?.fullName || 'Unknown';
  };

  const getProjectName = (projectId: string) => {
    return projects.find((p) => p.id === projectId)?.name || 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Admin Dashboard</h2>
        <p className="text-slate-600 mt-1">
          Monitor and manage all timesheet entries
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold opacity-90">Total Hours</h3>
            <div className="bg-white/20 p-2 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-bold">{stats.totalHours.toFixed(1)}</p>
          <p className="text-sm opacity-80 mt-2">All employees combined</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold opacity-90">Approved</h3>
            <div className="bg-white/20 p-2 rounded-lg">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-bold">{stats.approvedHours.toFixed(1)}</p>
          <p className="text-sm opacity-80 mt-2">Hours approved</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold opacity-90">Pending</h3>
            <div className="bg-white/20 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-bold">{stats.pendingCount}</p>
          <p className="text-sm opacity-80 mt-2">Entries awaiting approval</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-slate-900 p-2 rounded-lg">
            <Filter className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Employee
            </label>
            <select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
            >
              <option value="all">All Employees</option>
              {employeeUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.fullName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Project
            </label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
            >
              <option value="all">All Projects</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-slate-900 p-2 rounded-lg">
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Pending Approvals ({pendingEntries.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Employee
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Project
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Hours
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Task
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {pendingEntries.length > 0 ? (
                pendingEntries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm text-slate-900">
                      {getUserName(entry.userId)}
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600">
                      {new Date(entry.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-900">
                      {getProjectName(entry.projectId)}
                    </td>
                    <td className="py-3 px-4 text-sm font-semibold text-slate-900">
                      {entry.hoursWorked} hrs
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600 max-w-xs truncate">
                      {entry.taskDescription}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => approveEntry(entry.id)}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-all text-sm font-medium"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => rejectEntry(entry.id)}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 transition-all text-sm font-medium"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-slate-500"
                  >
                    No pending entries to approve
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-slate-900 p-2 rounded-lg">
            <Users className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            All Entries ({filteredEntries.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Employee
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Date
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Project
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Hours
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Task
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.length > 0 ? (
                filteredEntries
                  .sort(
                    (a, b) =>
                      new Date(b.date).getTime() - new Date(a.date).getTime()
                  )
                  .map((entry) => (
                    <tr
                      key={entry.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-slate-900">
                        {getUserName(entry.userId)}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">
                        {new Date(entry.date).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-900">
                        {getProjectName(entry.projectId)}
                      </td>
                      <td className="py-3 px-4 text-sm font-semibold text-slate-900">
                        {entry.hoursWorked} hrs
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600 max-w-xs truncate">
                        {entry.taskDescription}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${getStatusBadge(
                            entry.status
                          )}`}
                        >
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-slate-500"
                  >
                    No entries found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
