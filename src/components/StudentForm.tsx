import React, { useState } from 'react';
import { UserPlus, AlertCircle } from 'lucide-react';
import { Student } from '../types/Student';

interface StudentFormProps {
  onAddStudent: (student: Student) => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({
    name: '',
    attendance: '',
    grades: '',
    participation: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    const attendance = parseInt(formData.attendance);
    if (!formData.attendance || isNaN(attendance) || attendance < 0 || attendance > 100) {
      newErrors.attendance = 'Attendance must be between 0-100%';
    }

    const grades = parseFloat(formData.grades);
    if (!formData.grades || isNaN(grades) || grades < 0 || grades > 100) {
      newErrors.grades = 'Grades must be between 0-100';
    }

    const participation = parseInt(formData.participation);
    if (!formData.participation || isNaN(participation) || participation < 0 || participation > 10) {
      newErrors.participation = 'Participation must be between 0-10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const student: Student = {
        name: formData.name.trim(),
        attendance: parseInt(formData.attendance),
        grades: parseFloat(formData.grades),
        participation: parseInt(formData.participation)
      };

      onAddStudent(student);
      setFormData({ name: '', attendance: '', grades: '', participation: '' });
      setErrors({});
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-6">
        <UserPlus className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-xl font-semibold text-gray-800">Add New Student</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Student Name *
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Enter student name"
          />
          {errors.name && (
            <div className="flex items-center mt-1 text-sm text-red-600">
              <AlertCircle className="h-4 w-4 mr-1" />
              {errors.name}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="attendance" className="block text-sm font-medium text-gray-700 mb-1">
              Attendance (%) *
            </label>
            <input
              type="number"
              id="attendance"
              min="0"
              max="100"
              value={formData.attendance}
              onChange={(e) => handleChange('attendance', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.attendance ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="0-100"
            />
            {errors.attendance && (
              <div className="flex items-center mt-1 text-sm text-red-600">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.attendance}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="grades" className="block text-sm font-medium text-gray-700 mb-1">
              Grades (0-100) *
            </label>
            <input
              type="number"
              id="grades"
              min="0"
              max="100"
              step="0.1"
              value={formData.grades}
              onChange={(e) => handleChange('grades', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.grades ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="0-100"
            />
            {errors.grades && (
              <div className="flex items-center mt-1 text-sm text-red-600">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.grades}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="participation" className="block text-sm font-medium text-gray-700 mb-1">
              Participation (0-10) *
            </label>
            <input
              type="number"
              id="participation"
              min="0"
              max="10"
              value={formData.participation}
              onChange={(e) => handleChange('participation', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.participation ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="0-10"
            />
            {errors.participation && (
              <div className="flex items-center mt-1 text-sm text-red-600">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.participation}
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
        >
          Add Student
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
