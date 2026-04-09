import React, { useState } from 'react';
import { Plus, FileText, Calendar } from 'lucide-react';
import { Task } from '../../types';

const TaskBoard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kanban' | 'list'>('kanban');

  const mockTasks: Task[] = [
    {
      id: '1',
      internship_id: '1',
      mentor_id: '1',
      student_id: '1',
      title: 'Build React Component Library',
      description: 'Create reusable React components with TypeScript and Storybook documentation.',
      due_date: '2025-01-25',
      status: 'in_progress',
      weight: 20,
      created_at: '2025-01-15',
    },
    {
      id: '2',
      internship_id: '1',
      mentor_id: '1',
      student_id: '1',
      title: 'API Integration',
      description: 'Integrate REST APIs with proper error handling and loading states.',
      due_date: '2025-01-30',
      status: 'todo',
      weight: 15,
      created_at: '2025-01-15',
    },
    {
      id: '3',
      internship_id: '1',
      mentor_id: '1',
      student_id: '1',
      title: 'Unit Testing',
      description: 'Write comprehensive unit tests using Jest and React Testing Library.',
      due_date: '2025-02-05',
      status: 'submitted',
      weight: 10,
      created_at: '2025-01-15',
    },
    {
      id: '4',
      internship_id: '1',
      mentor_id: '1',
      student_id: '1',
      title: 'Performance Optimization',
      description: 'Optimize application performance using React.memo, useMemo, and code splitting.',
      due_date: '2025-02-10',
      status: 'completed',
      weight: 15,
      created_at: '2025-01-15',
    },
  ];

  const columns = [
    { id: 'todo', title: 'To Do', status: 'todo', color: 'border-gray-300 bg-gray-50' },
    { id: 'in_progress', title: 'In Progress', status: 'in_progress', color: 'border-blue-300 bg-blue-50' },
    { id: 'submitted', title: 'Submitted', status: 'submitted', color: 'border-purple-300 bg-purple-50' },
    { id: 'completed', title: 'Completed', status: 'completed', color: 'border-green-300 bg-green-50' },
  ];

  const getTasksByStatus = (status: string) => {
    return mockTasks.filter(task => task.status === status);
  };

  const getPriorityColor = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const daysUntilDue = Math.ceil((due.getTime() - today.getTime()) / (1000 * 3600 * 24));

    if (daysUntilDue < 0) return 'border-l-red-500';
    if (daysUntilDue <= 3) return 'border-l-orange-500';
    if (daysUntilDue <= 7) return 'border-l-yellow-500';
    return 'border-l-green-500';
  };

  const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
    <div className={`bg-white rounded-lg shadow-sm border-l-4 ${getPriorityColor(task.due_date)} p-4 mb-3 hover:shadow-md transition-shadow cursor-pointer`}>
      <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
        <div className="flex items-center">
          <Calendar className="h-3 w-3 mr-1" />
          {new Date(task.due_date).toLocaleDateString()}
        </div>
        <div className="flex items-center">
          <span className="font-medium">{task.weight}pts</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          task.status === 'completed' 
            ? 'bg-green-100 text-green-800'
            : task.status === 'submitted'
            ? 'bg-purple-100 text-purple-800'
            : task.status === 'in_progress'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {task.status.replace('_', ' ')}
        </span>
        <button className="text-blue-600 hover:text-blue-800 transition-colors">
          <FileText className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-gray-600">Manage your internship tasks and deliverables.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('kanban')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'kanban' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Kanban
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'list' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {columns.map(column => (
            <div key={column.id} className="text-center">
              <div className={`w-12 h-12 mx-auto rounded-full ${column.color} flex items-center justify-center mb-2`}>
                <span className="text-lg font-bold text-gray-600">
                  {getTasksByStatus(column.status).length}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-900">{column.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Kanban View */}
      {activeTab === 'kanban' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {columns.map(column => (
            <div key={column.id} className={`rounded-lg border-2 border-dashed ${column.color} p-4 min-h-96`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm">
                  {getTasksByStatus(column.status).length}
                </span>
              </div>
              
              <div className="space-y-3">
                {getTasksByStatus(column.status).map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>

              {column.status === 'todo' && (
                <button className="w-full mt-3 p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Task
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {activeTab === 'list' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">All Tasks</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {mockTasks.map(task => (
              <div key={task.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        task.status === 'completed' 
                          ? 'bg-green-500'
                          : task.status === 'submitted'
                          ? 'bg-purple-500'
                          : task.status === 'in_progress'
                          ? 'bg-blue-500'
                          : 'bg-gray-300'
                      }`}></div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{task.title}</h4>
                        <p className="text-sm text-gray-600">{task.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(task.due_date).toLocaleDateString()}
                    </div>
                    <div className="text-right">
                      <span className="font-medium">{task.weight}pts</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.status === 'completed' 
                        ? 'bg-green-100 text-green-800'
                        : task.status === 'submitted'
                        ? 'bg-purple-100 text-purple-800'
                        : task.status === 'in_progress'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskBoard;