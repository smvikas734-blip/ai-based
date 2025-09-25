import React from 'react';
import { X, User, Calendar, BookOpen, MessageSquare, Target, AlertTriangle } from 'lucide-react';
import { StudentWithRisk } from '../types/Student';
import { getRiskColor } from '../utils/riskCalculator';

interface StudentDetailProps {
  student: StudentWithRisk;
  onClose: () => void;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ student, onClose }) => {
  const getProgressBarColor = (value: number, threshold: number): string => {
    if (value >= threshold) return 'bg-green-500';
    if (value >= threshold * 0.7) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <User className="h-6 w-6 text-blue-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-800">Student Risk Assessment</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Student Info */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{student.name}</h3>
            <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-medium border ${getRiskColor(student.riskLevel)}`}>
              <AlertTriangle className="h-5 w-5 mr-2" />
              {student.riskLevel}
            </div>
          </div>

          {/* Risk Score */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Risk Score</span>
              <span className="text-lg font-bold text-gray-900">{student.riskScore}/7</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-300 ${
                  student.riskScore >= 5 ? 'bg-red-500' : 
                  student.riskScore >= 3 ? 'bg-orange-500' : 'bg-green-500'
                }`}
                style={{ width: `${(student.riskScore / 7) * 100}%` }}
              />
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-gray-700">Attendance</span>
              </div>
              <div className="mb-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-2xl font-bold text-gray-900">{student.attendance}%</span>
                  <span className={`text-sm ${student.attendance >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                    {student.attendance >= 75 ? 'Good' : 'Needs Improvement'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(student.attendance, 75)}`}
                    style={{ width: `${student.attendance}%` }}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600">Threshold: 75%</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <BookOpen className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-gray-700">Grades</span>
              </div>
              <div className="mb-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-2xl font-bold text-gray-900">{student.grades.toFixed(1)}</span>
                  <span className={`text-sm ${student.grades >= 50 ? 'text-green-600' : 'text-red-600'}`}>
                    {student.grades >= 50 ? 'Passing' : 'Failing'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(student.grades, 50)}`}
                    style={{ width: `${student.grades}%` }}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600">Threshold: 50/100</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <MessageSquare className="h-5 w-5 text-purple-600 mr-2" />
                <span className="font-medium text-gray-700">Participation</span>
              </div>
              <div className="mb-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-2xl font-bold text-gray-900">{student.participation}/10</span>
                  <span className={`text-sm ${student.participation >= 5 ? 'text-green-600' : 'text-red-600'}`}>
                    {student.participation >= 5 ? 'Active' : 'Low'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(student.participation, 5)}`}
                    style={{ width: `${(student.participation / 10) * 100}%` }}
                  />
                </div>
              </div>
              <p className="text-sm text-gray-600">Threshold: 5/10</p>
            </div>
          </div>

          {/* Suggested Action */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Target className="h-5 w-5 text-blue-600 mr-2" />
              <span className="font-medium text-blue-800">Suggested Action</span>
            </div>
            <p className="text-blue-700 font-medium">{student.suggestedAction}</p>
          </div>

          {/* Risk Factors */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-3">Risk Factors Breakdown:</h4>
            <ul className="space-y-2 text-sm">
              {student.attendance < 75 && (
                <li className="flex items-center text-red-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  Low attendance ({student.attendance}% &lt; 75%) - Risk Score: +2
                </li>
              )}
              {student.grades < 50 && (
                <li className="flex items-center text-red-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  Poor grades ({student.grades.toFixed(1)} &lt; 50) - Risk Score: +3
                </li>
              )}
              {student.participation < 5 && (
                <li className="flex items-center text-red-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  Low participation ({student.participation} &lt; 5) - Risk Score: +2
                </li>
              )}
              {student.riskScore === 0 && (
                <li className="flex items-center text-green-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  No risk factors identified - Student performing well
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
