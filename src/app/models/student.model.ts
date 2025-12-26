export interface Student {
  id: number;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;             
  timeZoneLabel: string;     
  course: string;
  marks: number;
  totalMarks: number;
  fees: number;
}
