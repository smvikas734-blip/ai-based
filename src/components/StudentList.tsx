import React from 'react';
import { Users, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { StudentWithRisk } from '../types/Student';
import { getRiskColor } from '../utils/riskCalculator';

interface StudentListProps {
  students: StudentWithRisk[];
  onSelectStudent: (student: StudentWithRisk) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, onSelectStudent }) => {
  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'HIGH RISK':
        return <AlertTriangle className="h-5 w-5" />;
      case 'MODERATE RISK':
        return <Info className="h-5 w-5" />;
      case 'LOW RISK':
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  if (students.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <Users className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-800">Students List</h2>
        </div>
        <div className="text-center py-8 text-gray-500">
          <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No students found. Add a student to get started!</p>
        </div>
      </div>
    );
  }

  const riskCounts = students.reduce((acc, student) => {
    acc[student.riskLevel] = (acc[student.riskLevel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Users className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-800">Students List</h2>
          <span className="ml-2 text-sm text-gray-500">({students.length} total)</span>
        </div>
      </div>

      {/* Risk Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-red-800">High Risk</p>
              <p className="text-2xl font-bold text-red-600">{riskCounts['HIGH RISK'] || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center">
            <Info className="h-5 w-5 text-orange-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-orange-800">Moderate Risk</p>
              <p className="text-2xl font-bold text-orange-600">{riskCounts['MODERATE RISK'] || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-green-800">Low Risk</p>
              <p className="text-2xl font-bold text-green-600">{riskCounts['LOW RISK'] || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Student Name</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Attendance</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Grades</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Participation</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Risk Level</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                onClick={() => onSelectStudent(student)}
              >
                <td className="py-3 px-4 font-medium text-gray-900">{student.name}</td>
                <td className="py-3 px-4 text-gray-700">{student.attendance}%</td>
                <td className="py-3 px-4 text-gray-700">{student.grades.toFixed(1)}</td>
                <td className="py-3 px-4 text-gray-700">{student.participation}/10</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium border ${getRiskColor(student.riskLevel)}`}>
                    {getRiskIcon(student.riskLevel)}
                    <span className="ml-1">{student.riskLevel}</span>
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{student.suggestedAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
