import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import AuthForm from './components/Auth/AuthForm';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import StudentDashboard from './components/Dashboard/StudentDashboard';
import MentorDashboard from './components/Dashboard/MentorDashboard';
import EmployerDashboard from './components/Dashboard/EmployerDashboard';
import InternshipList from './components/Internships/InternshipList';
import InternshipDetail from './components/Internships/InternshipDetail';
import ApplicationsList from './components/Applications/ApplicationsList';
import EvaluationsList from './components/Evaluations/EvaluationsList';
import SchedulePage from './components/Schedule/SchedulePage';
import MessagesPage from './components/Messages/MessagesPage';
import SettingsPage from './components/Settings/SettingsPage';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  const getDashboardComponent = () => {
    if (user.role === 'student') return <StudentDashboard />;
    if (user.role === 'mentor') return <MentorDashboard />;
    if (user.role === 'employer' || user.role === 'admin') return <EmployerDashboard />;
    return <StudentDashboard />;
  };

  const PlaceholderPage: React.FC<{ title: string; description: string }> = ({ title, description }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex">
          <Routes>
            <Route path="/*" element={<MainLayout />} />
          </Routes>
        </div>
      </div>
    </Router>
  );

  function MainLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const [activeRoute, setActiveRoute] = useState(location.pathname);

    React.useEffect(() => {
      setActiveRoute(location.pathname);
    }, [location.pathname]);

    return (
      <>
        <Sidebar activeItem={activeRoute} onItemClick={(href) => navigate(href)} />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={getDashboardComponent()} />
              <Route path="/internships" element={<InternshipList />} />
              <Route path="/internships/:id" element={<InternshipDetail />} />
              <Route path="/applications" element={<ApplicationsList />} />
              <Route path="/evaluations" element={<EvaluationsList />} />
              <Route path="/interns" element={<PlaceholderPage title="My Interns" description="Intern management features will be implemented here." />} />
              <Route path="/analytics" element={<PlaceholderPage title="Analytics" description="Analytics dashboard will be implemented here." />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </div>
        </main>
      </>
    );
  }
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;