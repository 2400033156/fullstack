import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Clock, 
  DollarSign, 
  Calendar, 
  Users, 
  ArrowLeft,
  Building,
  Globe,
  CheckCircle,
} from 'lucide-react';

const InternshipDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { internships, applyToInternship } = useApp();
  const { user } = useAuth();
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const internship = internships.find(i => i.id === id);

  if (!internship) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Internship Not Found</h2>
          <button
            onClick={() => navigate('/internships')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Internships
          </button>
        </div>
      </div>
    );
  }

  const handleApply = async () => {
    if (!coverLetter.trim()) {
      alert('Please write a cover letter');
      return;
    }

    setIsApplying(true);
    try {
      await applyToInternship(internship.id, coverLetter);
      setShowApplicationModal(false);
      setCoverLetter('');
      alert('Application submitted successfully!');
    } catch {
      alert('Failed to submit application');
    } finally {
      setIsApplying(false);
    }
  };

  const isDeadlinePassed = new Date(internship.application_deadline) < new Date();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/internships')}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Internships
          </button>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Header Section */}
          <div className="px-8 py-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{internship.title}</h1>
                  <span className="ml-4 bg-green-100 text-green-800 px-3 py-1 text-sm font-medium rounded-full">
                    {internship.status}
                  </span>
                </div>
                
                <div className="flex items-center text-blue-600 mb-4">
                  <Building className="h-5 w-5 mr-2" />
                  <span className="text-lg font-medium">{internship.company?.name}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                    ${internship.stipend}/month
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2 text-blue-600" />
                    {internship.duration_weeks} weeks
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2 text-purple-600" />
                    Starts {new Date(internship.start_date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2 text-orange-600" />
                    Apply by {new Date(internship.application_deadline).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-0 md:ml-6">
                {user?.role === 'student' && (
                  <button
                    onClick={() => setShowApplicationModal(true)}
                    disabled={isDeadlinePassed}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                      isDeadlinePassed
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isDeadlinePassed ? 'Deadline Passed' : 'Apply Now'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="px-8 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Description */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">About this Internship</h2>
                  <p className="text-gray-700 leading-relaxed">{internship.description}</p>
                </div>

                {/* Skills Required */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Skills Required</h2>
                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map(skill => (
                      <span
                        key={skill}
                        className="bg-blue-100 text-blue-800 px-3 py-1 text-sm font-medium rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Timeline</h2>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-600">
                        Application Deadline: {new Date(internship.application_deadline).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-600">
                        Start Date: {new Date(internship.start_date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-sm text-gray-600">
                        End Date: {new Date(internship.end_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Company Info */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">About the Company</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{internship.company?.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{internship.company?.description}</p>
                    </div>
                    {internship.company?.website && (
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 mr-2 text-gray-400" />
                        <a
                          href={internship.company.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Facts</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Duration</span>
                      <span className="text-sm font-medium text-gray-900">{internship.duration_weeks} weeks</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Stipend</span>
                      <span className="text-sm font-medium text-gray-900">${internship.stipend}/month</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Type</span>
                      <span className="text-sm font-medium text-gray-900">Remote</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Status</span>
                      <span className="text-sm font-medium text-green-600 capitalize">{internship.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Apply for {internship.title}</h2>
            </div>
            
            <div className="px-6 py-4">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Letter *
                </label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us why you're interested in this internship and what makes you a great fit..."
                />
              </div>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Application Requirements:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Complete cover letter explaining your interest</li>
                      <li>Updated resume (will be attached from your profile)</li>
                      <li>Relevant portfolio links (if applicable)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowApplicationModal(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleApply}
                disabled={isApplying || !coverLetter.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isApplying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InternshipDetail;