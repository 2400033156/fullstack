import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Star, 
  Award, 
  Calendar, 
  User, 
  FileText, 
  Download,
  Eye
} from 'lucide-react';

interface Evaluation {
  id: string;
  internship_id: string;
  student_id: string;
  evaluator_id: string;
  internship_title: string;
  student_name: string;
  evaluator_name: string;
  rubric_scores: Record<string, number>;
  overall_score: number;
  remarks: string;
  created_at: string;
  type: 'mid_term' | 'final';
  status: 'draft' | 'submitted' | 'completed';
}

const EvaluationsList: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'received' | 'given'>('received');
  const [selectedEvaluation, setSelectedEvaluation] = useState<Evaluation | null>(null);
  
  const downloadEvaluation = (evaluation: Evaluation) => {
    const data = {
      ...evaluation,
      downloaded_at: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${evaluation.internship_title.replace(/\s+/g, '_')}_${evaluation.id}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  // Mock evaluations data
  const mockEvaluations: Evaluation[] = [
    {
      id: '1',
      internship_id: '1',
      student_id: '1',
      evaluator_id: '2',
      internship_title: 'Frontend Developer Intern',
      student_name: 'John Doe',
      evaluator_name: 'Sarah Wilson',
      rubric_scores: {
        'Technical Skills': 85,
        'Communication': 90,
        'Problem Solving': 88,
        'Time Management': 82,
        'Code Quality': 87
      },
      overall_score: 86.4,
      remarks: 'Excellent progress throughout the internship. Shows strong technical skills and great communication with the team. Code quality has improved significantly over the duration.',
      created_at: '2025-01-15T10:00:00Z',
      type: 'final',
      status: 'completed'
    },
    {
      id: '2',
      internship_id: '2',
      student_id: '1',
      evaluator_id: '3',
      internship_title: 'Backend Developer Intern',
      student_name: 'John Doe',
      evaluator_name: 'Mike Johnson',
      rubric_scores: {
        'Technical Skills': 78,
        'Communication': 85,
        'Problem Solving': 80,
        'Time Management': 75,
        'Code Quality': 82
      },
      overall_score: 80.0,
      remarks: 'Good understanding of backend concepts. Needs improvement in time management and meeting deadlines consistently.',
      created_at: '2025-01-10T14:30:00Z',
      type: 'mid_term',
      status: 'completed'
    },
    {
      id: '3',
      internship_id: '3',
      student_id: '2',
      evaluator_id: '1',
      internship_title: 'UI/UX Design Intern',
      student_name: 'Alice Smith',
      evaluator_name: 'John Doe',
      rubric_scores: {
        'Design Skills': 92,
        'Creativity': 95,
        'User Research': 88,
        'Communication': 90,
        'Tool Proficiency': 93
      },
      overall_score: 91.6,
      remarks: 'Outstanding creative work and excellent understanding of user-centered design principles. Consistently delivers high-quality designs.',
      created_at: '2025-01-12T16:45:00Z',
      type: 'final',
      status: 'completed'
    }
  ];

  const receivedEvaluations = mockEvaluations.filter(e => 
    user?.role === 'student' && e.student_id === user.id
  );

  const givenEvaluations = mockEvaluations.filter(e => 
    (user?.role === 'mentor' || user?.role === 'employer') && e.evaluator_id === user.id
  );

  const currentEvaluations = activeTab === 'received' ? receivedEvaluations : givenEvaluations;

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getGradeFromScore = (score: number) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const EvaluationModal: React.FC<{ evaluation: Evaluation; onClose: () => void }> = ({ evaluation, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Evaluation Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>
        
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Evaluation Info</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Internship:</span> {evaluation.internship_title}</div>
                <div><span className="font-medium">Student:</span> {evaluation.student_name}</div>
                <div><span className="font-medium">Evaluator:</span> {evaluation.evaluator_name}</div>
                <div><span className="font-medium">Type:</span> {evaluation.type.replace('_', ' ').toUpperCase()}</div>
                <div><span className="font-medium">Date:</span> {new Date(evaluation.created_at).toLocaleDateString()}</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full text-2xl font-bold ${getScoreColor(evaluation.overall_score)}`}>
                {getGradeFromScore(evaluation.overall_score)}
              </div>
              <p className="text-lg font-semibold text-gray-900 mt-2">{evaluation.overall_score.toFixed(1)}%</p>
              <p className="text-sm text-gray-600">Overall Score</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Detailed Scores</h3>
            <div className="space-y-3">
              {Object.entries(evaluation.rubric_scores).map(([criteria, score]) => (
                <div key={criteria} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{criteria}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getScoreColor(score)}`}>
                      {score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Evaluator Remarks</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed">{evaluation.remarks}</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          <button onClick={() => downloadEvaluation(evaluation)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Download
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Evaluations</h1>
        <p className="text-gray-600">
          {user?.role === 'student' 
            ? 'View your performance evaluations and feedback.' 
            : 'Manage evaluations for your interns.'}
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('received')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'received'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {user?.role === 'student' ? 'My Evaluations' : 'Received Evaluations'} ({receivedEvaluations.length})
            </button>
            {(user?.role === 'mentor' || user?.role === 'employer') && (
              <button
                onClick={() => setActiveTab('given')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'given'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Given Evaluations ({givenEvaluations.length})
              </button>
            )}
          </nav>
        </div>

        <div className="p-6">
          {currentEvaluations.length === 0 ? (
            <div className="text-center py-12">
              <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Evaluations Found</h3>
              <p className="text-gray-600">
                {activeTab === 'received' 
                  ? "You don't have any evaluations yet." 
                  : "You haven't given any evaluations yet."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {currentEvaluations.map(evaluation => (
                <div key={evaluation.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {evaluation.internship_title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {activeTab === 'received' ? `Evaluated by ${evaluation.evaluator_name}` : `Student: ${evaluation.student_name}`}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(evaluation.created_at).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-1" />
                          {evaluation.type.replace('_', ' ').toUpperCase()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(evaluation.overall_score)}`}>
                        <Star className="h-4 w-4 mr-1" />
                        {evaluation.overall_score.toFixed(1)}% ({getGradeFromScore(evaluation.overall_score)})
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 line-clamp-2">{evaluation.remarks}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4 text-sm text-gray-500">
                      <span>{Object.keys(evaluation.rubric_scores).length} criteria evaluated</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        evaluation.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {evaluation.status}
                      </span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedEvaluation(evaluation)}
                        className="flex items-center px-3 py-1 text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </button>
                      <button onClick={() => downloadEvaluation(evaluation)} className="flex items-center px-3 py-1 text-gray-600 hover:text-gray-800 transition-colors">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Statistics */}
      {currentEvaluations.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {(currentEvaluations.reduce((sum, e) => sum + e.overall_score, 0) / currentEvaluations.length).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Average Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {Math.max(...currentEvaluations.map(e => e.overall_score)).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Highest Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {currentEvaluations.filter(e => e.type === 'final').length}
              </div>
              <div className="text-sm text-gray-600">Final Evaluations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {currentEvaluations.filter(e => e.overall_score >= 80).length}
              </div>
              <div className="text-sm text-gray-600">Above 80%</div>
            </div>
          </div>
        </div>
      )}

      {selectedEvaluation && (
        <EvaluationModal
          evaluation={selectedEvaluation}
          onClose={() => setSelectedEvaluation(null)}
        />
      )}
    </div>
  );
};

export default EvaluationsList;