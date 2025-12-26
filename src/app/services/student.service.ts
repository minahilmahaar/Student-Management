import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly students: Student[] = [
    { id: 1, name: 'John Smith',  gender: 'Male',   dob: '1997-11-12T00:00:00.000+05:30', timeZoneLabel: '(India Standard Time)', course: 'MBA',   marks: 520, totalMarks: 600, fees: 1899 },
    { id: 2, name: 'Mark Vought', gender: 'Male',   dob: '1998-10-06T00:00:00.000+05:30', timeZoneLabel: '(India Standard Time)', course: 'B.Tech', marks: 420, totalMarks: 600, fees: 2899 },
    { id: 3, name: 'Sarah King',  gender: 'Female', dob: '1996-09-22T00:00:00.000+05:30', timeZoneLabel: '(India Standard Time)', course: 'B.Tech', marks: 540, totalMarks: 600, fees: 2899 },
    { id: 4, name: 'Merry Jane',  gender: 'Female', dob: '1995-06-12T00:00:00.000+05:30', timeZoneLabel: '(India Standard Time)', course: 'MBA',   marks: 380, totalMarks: 600, fees: 1899 },
    { id: 5, name: 'Steve Smith', gender: 'Male',   dob: '1999-12-21T00:00:00.000+05:30', timeZoneLabel: '(India Standard Time)', course: 'M.Sc',  marks: 430, totalMarks: 600, fees: 799  },
    { id: 6, name: 'Jonas Weber', gender: 'Male',   dob: '1997-06-18T00:00:00.000+05:30', timeZoneLabel: '(India Standard Time)', course: 'M.Sc',  marks: 320, totalMarks: 600, fees: 799  }
  ];

  getStudents(): Student[] {
   
    return this.students.map(s => ({ ...s }));
  }
}
