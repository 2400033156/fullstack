import React from 'react';
import { Users, CheckCircle, Clock, Star, MessageSquare, TrendingUp } from 'lucide-react';

const MentorDashboard: React.FC = () => {
  const mockData = {
    totalInterns: 8,
    activeTasks: 15,
    pendingReviews: 6,
    averageRating: 4.8,
  };

  const recentSubmissions = [
    {
      id: 1,
      studentName: 'Alice Johnson',
      taskTitle: 'React Component Library',
      submittedAt: '2025-01-15T10:30:00Z',
      status: 'pending',
      internship: 'Frontend Developer',
    },
    {
      id: 2,
      studentName: 'Bob Chen',
      taskTitle: 'API Documentation',
      submittedAt: '2025-01-15T09:15:00Z',
      status: 'reviewed',
      internship: 'Backend Developer',
    },
    {
      id: 3,
      studentName: 'Carol Williams',
      taskTitle: 'User Interface Mockups',
      submittedAt: '2025-01-14T16:45:00Z',
      status: 'pending',
      internship: 'UI/UX Designer',
    },
  ];

  const myInterns = [
    {
      id: 1,
      name: 'Alice Johnson',
      internship: 'Frontend Developer',
      progress: 75,
      tasksCompleted: 8,
      totalTasks: 12,
    },
    {
      id: 2,
      name: 'Bob Chen',
      internship: 'Backend Developer',
      progress: 60,
      tasksCompleted: 6,
      totalTasks: 10,
    },
    {
      id: 3,
      name: 'Carol Williams',
      internship: 'UI/UX Designer',
      progress: 90,
      tasksCompleted: 9,
      totalTasks: 10,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mentor Dashboard</h1>
        <p className="text-gray-600">Manage your interns and track their progress.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Users className="h-6 w-6 text-teal-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Interns</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.totalInterns}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Tasks</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.activeTasks}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Reviews</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.pendingReviews}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-gray-900">{mockData.averageRating}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Submissions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Submissions</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{submission.studentName}</p>
                    <p className="text-sm text-gray-600">{submission.taskTitle}</p>
                    <p className="text-xs text-gray-500">{submission.internship}</p>
                    <p className="text-xs text-gray-500">
                      Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(submission.status)}`}>
                      {submission.status}
                    </span>
                    <button className="text-xs text-blue-600 hover:text-blue-800 transition-colors">
                      Review
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* My Interns Progress */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">My Interns</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {myInterns.map((intern) => (
                <div key={intern.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{intern.name}</p>
                      <p className="text-sm text-gray-600">{intern.internship}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{intern.progress}%</p>
                      <p className="text-xs text-gray-500">{intern.tasksCompleted}/{intern.totalTasks} tasks</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-teal-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${intern.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button className="flex items-center px-4 py-3 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 transition-colors">
              <CheckCircle className="h-5 w-5 mr-3" />
              Create New Task
            </button>
            <button className="flex items-center px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
              <MessageSquare className="h-5 w-5 mr-3" />
              Send Message
            </button>
            <button className="flex items-center px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors">
              <TrendingUp className="h-5 w-5 mr-3" />
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;