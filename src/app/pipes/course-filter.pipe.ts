import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';

@Pipe({
  name: 'courseFilter',
  standalone: true
})
export class CourseFilterPipe implements PipeTransform {
  transform(students: Student[] | null | undefined, course: string): Student[] {
    if (!students) return [];
    if (!course || course === 'All') return students;
    return students.filter(s => s.course === course);
 }
} 
