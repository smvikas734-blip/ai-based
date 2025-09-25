export interface Student {
  name: string;
  attendance: number;
  grades: number;
  participation: number;
}

export interface StudentWithRisk extends Student {
  riskScore: number;
  riskLevel: 'LOW RISK' | 'MODERATE RISK' | 'HIGH RISK';
  suggestedAction: string;
}
