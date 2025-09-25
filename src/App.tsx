import React, { useState, useEffect } from 'react';
import { GraduationCap, Brain } from 'lucide-react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import { Student, StudentWithRisk } from './types/Student';
import { calculateRiskAssessment } from './utils/riskCalculator';

const STORAGE_KEY = 'dropout-prediction-students';

function App() {
  const [students, setStudents] = useState<StudentWithRisk[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentWithRisk | null>(null);

  // Load students from localStorage on component mount
  useEffect(() => {
    const savedStudents = localStorage.getItem(STORAGE_KEY);
    if (savedStudents) {
      try {
        const parsed: Student[] = JSON.parse(savedStudents);
        const studentsWithRisk = parsed.map(calculateRiskAssessment);
        setStudents(studentsWithRisk);
      } catch (error) {
        console.error('Error loading students from storage:', error);
      }
    }
  }, []);

  // Save students to localStorage whenever students change
  useEffect(() => {
    if (students.length > 0) {
      const studentsToSave = students.map(({ riskScore, riskLevel, suggestedAction, ...student }) => student);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studentsToSave));
    }
  }, [students]);

  const handleAddStudent = (student: Student) => {
    const studentWithRisk = calculateRiskAssessment(student);
    setStudents(prev => [...prev, studentWithRisk]);
  };

  const handleSelectStudent = (student: StudentWithRisk) => {
    setSelectedStudent(student);
  };

  const handleCloseDetail = () => {
    setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="flex items-center">
                <Brain className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">AI Dropout Prediction System</h1>
                  <p className="text-sm text-gray-600">Early intervention through data-driven insights</p>
                </div>
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <GraduationCap className="h-5 w-5 mr-1" />
              <span>{students.length} students monitored</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Student Form */}
          <div className="lg:col-span-1">
            <StudentForm onAddStudent={handleAddStudent} />
          </div>

          {/* Student List */}
          <div className="lg:col-span-2">
            <StudentList students={students} onSelectStudent={handleSelectStudent} />
          </div>
        </div>
      </main>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <StudentDetail student={selectedStudent} onClose={handleCloseDetail} />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>AI-based Student Dropout Prediction System - Helping educators identify at-risk students early</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
