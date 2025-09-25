import { Student, StudentWithRisk } from '../types/Student';

export const calculateRiskAssessment = (student: Student): StudentWithRisk => {
  let riskScore = 0;
  
  if (student.attendance < 75) {
    riskScore += 2;
  }
  if (student.grades < 50) {
    riskScore += 3;
  }
  if (student.participation < 5) {
    riskScore += 2;
  }

  let riskLevel: 'LOW RISK' | 'MODERATE RISK' | 'HIGH RISK';
  let suggestedAction: string;

  if (riskScore >= 5) {
    riskLevel = 'HIGH RISK';
    suggestedAction = 'Schedule Counseling Session';
  } else if (riskScore >= 3) {
    riskLevel = 'MODERATE RISK';
    suggestedAction = 'Suggest Counseling';
  } else {
    riskLevel = 'LOW RISK';
    suggestedAction = 'Keep Monitoring';
  }

  return {
    ...student,
    riskScore,
    riskLevel,
    suggestedAction
  };
};

export const getRiskColor = (riskLevel: string): string => {
  switch (riskLevel) {
    case 'HIGH RISK':
      return 'text-red-600 bg-red-50 border-red-200';
    case 'MODERATE RISK':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'LOW RISK':
      return 'text-green-600 bg-green-50 border-green-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};
