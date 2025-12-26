import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from './models/student.model';
import { StudentService } from './services/student.service';
import { CourseFilterPipe } from './pipes/course-filter.pipe';
import { PercentFixedPipe } from './pipes/percent-fixed.pipe';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CourseFilterPipe,
    PercentFixedPipe
  ],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  title = 'Student Management';

  students: Student[] = [];
  selectedCourse = 'All';
  courses: string[] = ['All'];

  editingId: number | null = null;   
  newRowId: number | null = null; 

totalStudents = new Promise((resolve, rejection) => {
  setTimeout(() => {
    resolve(this.students.length);
  }, 2000);
});

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
    this.courses = ['All', ...new Set(this.students.map(s => s.course))];
  }

  onEdit(s: Student): void {
    this.editingId = s.id;           
  }

  onDelete(s: Student): void {
    const ok = confirm(`Delete student: ${s.name}?`);
    if (!ok) return;
    this.students = this.students.filter(x => x.id !== s.id);

    if (this.editingId === s.id) {
      this.editingId = null;
    }

    if (this.newRowId === s.id) {
      this.newRowId = null;
    }
  }

  isEditing(s: Student): boolean {
    return this.editingId === s.id || this.newRowId === s.id;
  }

  addNewRow(index: number) {
    const newStudent: Student = {
      id: this.generateId(),
      name: '',
      gender: 'Male',
      dob: '',
      timeZoneLabel: '',
  //course: '',
 course: this.selectedCourse && this.selectedCourse !== 'All' ? this.selectedCourse : '',
      marks: 0,
      totalMarks: 100,
      fees: 0
    };

    this.students.splice(index + 1, 0, newStudent);
    this.newRowId = newStudent.id; 
    this.students.push(newStudent);
     if (this.selectedCourse && this.selectedCourse !== 'All') {
    this.students[index + 1].course = this.selectedCourse;
  }
  }

  saveNewRow(s: Student) {
    const index = this.students.findIndex(x => x.id === s.id);
    if (index !== -1) {
      this.students.splice(index, 1);
      s.id = this.generateId();
      this.students.push(s);
    }

    this.newRowId = null;
    this.editingId = null;

 
    if (!this.courses.includes(s.course) && s.course) {
      this.courses.push(s.course);
    }

    alert(`Student "${s.name}" saved successfully at last row!`);
  }

  cancelNewRow(s: Student) {
    const index = this.students.findIndex(x => x.id === s.id);
    if (index !== -1) {
      this.students.splice(index, 1);
    }
    this.newRowId = null;
    this.editingId = null;
  }

  generateId(): number {
    return this.students.length > 0
      ? Math.max(...this.students.map(s => s.id)) + 1
      : 1;
  }
}
function resolve(resolve: (value: unknown) => void, reject: (reason?: any) => void): void {
  throw new Error('Function not implemented.');
}

function rejection(resolve: (value: unknown) => void, reject: (reason?: any) => void): void {
  throw new Error('Function not implemented.');
}

