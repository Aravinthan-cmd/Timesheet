import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTimesheet } from '../contexts/TimesheetContext';
import { Plus, CreditCard as Edit2, Trash2, Save, X } from 'lucide-react';

export const TimesheetModule = () => {
  const { user } = useAuth();
  const { entries, projects, addEntry, updateEntry, deleteEntry } =
    useTimesheet();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    projectId: '',
    hoursWorked: '',
    taskDescription: '',
  });

  const userEntries = entries
    .filter((e) => e.userId === user?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.projectId || !formData.hoursWorked || !formData.taskDescription) {
      alert('Please fill all fields');
      return;
    }

    if (editingId) {
      updateEntry(editingId, {
        projectId: formData.projectId,
        date: formData.date,
        hoursWorked: parseFloat(formData.hoursWorked),
        taskDescription: formData.taskDescription,
      });
      setEditingId(null);
    } else {
      addEntry({
        userId: user!.id,
        projectId: formData.projectId,
        date: formData.date,
        hoursWorked: parseFloat(formData.hoursWorked),
        taskDescription: formData.taskDescription,
        status: 'pending',
      });
    }

    setFormData({
      date: new Date().toISOString().split('T')[0],
      projectId: '',
      hoursWorked: '',
      taskDescription: '',
    });
    setIsFormOpen(false);
  };

  const handleEdit = (entry: typeof userEntries[0]) => {
    if (entry.status !== 'pending') {
      alert('Only pending entries can be edited');
      return;
    }

    setEditingId(entry.id);
    setFormData({
      date: entry.date,
      projectId: entry.projectId,
      hoursWorked: entry.hoursWorked.toString(),
      taskDescription: entry.taskDescription,
    });
    setIsFormOpen(true);
  };

  const handleDelete = (id: string, status: string) => {
    if (status !== 'pending') {
      alert('Only pending entries can be deleted');
      return;
    }

    if (window.confirm('Are you sure you want to delete this entry?')) {
      deleteEntry(id);
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      projectId: '',
      hoursWorked: '',
      taskDescription: '',
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  const getProjectName = (projectId: string) => {
    return projects.find((p) => p.id === projectId)?.name || 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">My Timesheets</h2>
            <p className="text-slate-600 mt-1">
              Log your daily work hours and track your entries
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-all transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">New Entry</span>
          </button>
        </div>
      </div>

      {isFormOpen && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit Entry' : 'New Timesheet Entry'}
            </h3>
            <button
              onClick={handleCancel}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Project
                </label>
                <select
                  value={formData.projectId}
                  onChange={(e) =>
                    setFormData({ ...formData, projectId: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                  required
                >
                  <option value="">Select a project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Hours Worked
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="24"
                  value={formData.hoursWorked}
                  onChange={(e) =>
                    setFormData({ ...formData, hoursWorked: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none"
                  placeholder="e.g., 8"
                  required
                />
              </div>

              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Task Description
                </label>
                <textarea
                  value={formData.taskDescription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      taskDescription: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-500 focus:border-transparent outline-none resize-none"
                  rows={3}
                  placeholder="Describe the task you worked on..."
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-4">
              <button
                type="submit"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-all font-medium"
              >
                <Save className="w-4 h-4" />
                <span>{editingId ? 'Update Entry' : 'Save Entry'}</span>
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-6">
          My Entries ({userEntries.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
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
                  Description
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {userEntries.length > 0 ? (
                userEntries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm text-slate-900">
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
                    <td className="py-3 px-4">
                      {entry.status === 'pending' && (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEdit(entry)}
                            className="p-1.5 rounded-lg hover:bg-blue-100 text-blue-600 transition-all"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(entry.id, entry.status)}
                            className="p-1.5 rounded-lg hover:bg-red-100 text-red-600 transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-slate-500"
                  >
                    No entries yet. Click "New Entry" to get started!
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
