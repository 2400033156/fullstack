import React from 'react';
import { Briefcase, Users, TrendingUp, Award, Plus, Eye, UserPlus } from 'lucide-react';

const EmployerDashboard: React.FC = () => {
  const mockData = {
    activeInternships: 12,
    totalApplications: 145,
    activeInterns: 28,
    completedPrograms: 45,
  };

  const recentInternships = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      applicationsCount: 23,
      status: 'active',
      deadline: '2025-02-15',
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      applicationsCount: 18,
      status: 'active',
      deadline: '2025-02-20',
    },
    {
      id: 3,
      title: 'Data Science Intern',
      applicationsCount: 31,
      status: 'closed',
      deadline: '2025-01-30',
    },
  ];

  const topPerformers = [
    {
      id: 1,
      name: 'Alice Johnson',
      program: 'Frontend Developer',
      score: 95,
      tasksCompleted: 12,
    },
    {
      id: 2,
      name: 'Bob Chen',
      program: 'Backend Developer',
      score: 92,
      tasksCompleted: 10,
    },
    {
      id: 3,
      name: 'Carol Williams',
      program: 'UI/UX Designer',
      score: 88,
      tasksCompleted: 11,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100';
      case 'closed':
        return 'text-gray-600 bg-gray-100';
      case 'draft':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employer Dashboard</h1>
          <p className="text-gray-600">Manage your internship programs and track performance.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Post New Internship
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Briefcase className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Internships</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.activeInternships}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.totalApplications}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Interns</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.activeInterns}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed Programs</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.completedPrograms}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Internships */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Internships</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentInternships.map((internship) => (
                <div key={internship.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{internship.title}</p>
                    <p className="text-sm text-gray-600">{internship.applicationsCount} applications</p>
                    <p className="text-xs text-gray-500">Deadline: {internship.deadline}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(internship.status)}`}>
                      {internship.status}
                    </span>
                    <div className="flex space-x-1">
                      <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-green-600 transition-colors">
                        <UserPlus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Performers</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div key={performer.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{performer.name}</p>
                    <p className="text-sm text-gray-600">{performer.program}</p>
                    <p className="text-xs text-gray-500">{performer.tasksCompleted} tasks completed</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{performer.score}%</p>
                    <p className="text-xs text-gray-500">score</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Chart Placeholder */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Analytics Overview</h2>
        </div>
        <div className="p-6">
          <div className="h-64 flex items-center justify-center text-gray-500 bg-gray-50 rounded-lg">
            <p>Analytics charts will be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;