import { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTimesheet } from '../contexts/TimesheetContext';
import { Clock, Calendar, TrendingUp, BarChart3 } from 'lucide-react';

export const EmployeeDashboard = () => {
  const { user } = useAuth();
  const { entries, projects } = useTimesheet();

  const userEntries = useMemo(
    () => entries.filter((e) => e.userId === user?.id),
    [entries, user]
  );

  const stats = useMemo(() => {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    const weekHours = userEntries
      .filter((e) => new Date(e.date) >= weekAgo)
      .reduce((sum, e) => sum + e.hoursWorked, 0);

    const monthHours = userEntries
      .filter((e) => new Date(e.date) >= monthAgo)
      .reduce((sum, e) => sum + e.hoursWorked, 0);

    return { weekHours, monthHours };
  }, [userEntries]);

  const dayWiseData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map((date) => {
      const hours = userEntries
        .filter((e) => e.date === date)
        .reduce((sum, e) => sum + e.hoursWorked, 0);
      return {
        date,
        hours,
        label: new Date(date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
      };
    });
  }, [userEntries]);

  const projectWiseData = useMemo(() => {
    const projectMap = new Map<string, number>();
    userEntries.forEach((entry) => {
      const current = projectMap.get(entry.projectId) || 0;
      projectMap.set(entry.projectId, current + entry.hoursWorked);
    });

    return Array.from(projectMap.entries())
      .map(([projectId, hours]) => ({
        projectId,
        projectName:
          projects.find((p) => p.id === projectId)?.name || 'Unknown',
        hours,
      }))
      .sort((a, b) => b.hours - a.hours);
  }, [userEntries, projects]);

  const maxDayHours = Math.max(...dayWiseData.map((d) => d.hours), 1);
  const maxProjectHours = Math.max(...projectWiseData.map((d) => d.hours), 1);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">
          Welcome, {user?.fullName}!
        </h2>
        <p className="text-slate-600 mt-1">
          Here's your timesheet overview and statistics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold opacity-90">This Week</h3>
            <div className="bg-white/20 p-2 rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-bold">{stats.weekHours.toFixed(1)} hrs</p>
          <p className="text-sm opacity-80 mt-2">Last 7 days</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold opacity-90">This Month</h3>
            <div className="bg-white/20 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-bold">{stats.monthHours.toFixed(1)} hrs</p>
          <p className="text-sm opacity-80 mt-2">Last 30 days</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-slate-900 p-2 rounded-lg">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Day-wise Hours Worked
            </h3>
          </div>

          <div className="space-y-4">
            {dayWiseData.map((day, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{day.label}</span>
                  <span className="font-semibold text-slate-900">
                    {day.hours.toFixed(1)} hrs
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(day.hours / maxDayHours) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-slate-900 p-2 rounded-lg">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Project-wise Hours Worked
            </h3>
          </div>

          <div className="space-y-4">
            {projectWiseData.length > 0 ? (
              projectWiseData.map((project, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {project.projectName}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {project.hours.toFixed(1)} hrs
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(project.hours / maxProjectHours) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-500 text-center py-8">
                No project data available
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
