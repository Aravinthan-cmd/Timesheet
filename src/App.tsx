import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { TimesheetProvider } from './contexts/TimesheetContext';
import { LoginPage } from './components/LoginPage';
import { Layout } from './components/Layout';
import { EmployeeDashboard } from './components/EmployeeDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { TimesheetModule } from './components/TimesheetModule';
import { LayoutDashboard, Clock } from 'lucide-react';

type View = 'dashboard' | 'timesheets';

function AppContent() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');

  if (!user) {
    return <LoginPage />;
  }

  return (
    <Layout>
      <div className="mb-6">
        <div className="flex items-center space-x-2 border-b border-slate-200">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex items-center space-x-2 px-4 py-3 font-medium transition-all relative ${
              currentView === 'dashboard'
                ? 'text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
            {currentView === 'dashboard' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900" />
            )}
          </button>

          {user.role === 'employee' && (
            <button
              onClick={() => setCurrentView('timesheets')}
              className={`flex items-center space-x-2 px-4 py-3 font-medium transition-all relative ${
                currentView === 'timesheets'
                  ? 'text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>My Timesheets</span>
              {currentView === 'timesheets' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900" />
              )}
            </button>
          )}
        </div>
      </div>

      {currentView === 'dashboard' && (
        <>
          {user.role === 'employee' ? (
            <EmployeeDashboard />
          ) : (
            <AdminDashboard />
          )}
        </>
      )}

      {currentView === 'timesheets' && user.role === 'employee' && (
        <TimesheetModule />
      )}
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <TimesheetProvider>
        <AppContent />
      </TimesheetProvider>
    </AuthProvider>
  );
}

export default App;
