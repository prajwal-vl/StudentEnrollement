import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { StudentModel } from '../models/student.model';
import { CourseModel } from '../models/course.model';
import { EnrollmentModel } from '../models/enrollment.model';

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enroll-student.html',
  styleUrl: './enroll-student.css'
})
export class EnrollStudentComponent {

  // ✅ Student List
  students: StudentModel[] = [
    new StudentModel(1, 'Prajwal', 'prajwal@email.com', 20),
    new StudentModel(2, 'Abhijith', 'abhijith@email.com', 21),
  ];

  // ✅ Course List
  courses: CourseModel[] = [
    new CourseModel(101, 'Angular Basics', 'Intro to Angular', 4),
    new CourseModel(102, 'TypeScript Advanced', 'OOP + Type Safety', 3),
  ];

  // ✅ Selected IDs
  selectedStudentId: number = this.students[0].id;
  selectedCourseId: number = this.courses[0].id;

  // ✅ Enrollment list
  enrollments: EnrollmentModel[] = [];

  // ✅ Add Student Form
  newStudentName: string = '';
  newStudentEmail: string = '';
  newStudentAge: number = 18;

  // ✅ Add Course Form
  newCourseTitle: string = '';
  newCourseDescription: string = '';
  newCourseCredits: number = 1;

  // ✅ Add Student Function
  addStudent() {
    if (!this.newStudentName || !this.newStudentEmail || !this.newStudentAge) {
      alert("❌ Please fill all student fields");
      return;
    }

    const newId = this.students.length + 1;

    const student = new StudentModel(
      newId,
      this.newStudentName,
      this.newStudentEmail,
      this.newStudentAge
    );

    this.students.push(student);

    // Auto select newly added student
    this.selectedStudentId = student.id;

    // Clear form
    this.newStudentName = '';
    this.newStudentEmail = '';
    this.newStudentAge = 18;
  }

  // ✅ Add Course Function
  addCourse() {
    if (!this.newCourseTitle || !this.newCourseDescription || !this.newCourseCredits) {
      alert("❌ Please fill all course fields");
      return;
    }

    const newId = 100 + this.courses.length + 1;

    const course = new CourseModel(
      newId,
      this.newCourseTitle,
      this.newCourseDescription,
      this.newCourseCredits
    );

    this.courses.push(course);

    // Auto select newly added course
    this.selectedCourseId = course.id;

    // Clear form
    this.newCourseTitle = '';
    this.newCourseDescription = '';
    this.newCourseCredits = 1;
  }

  // ✅ Enroll Function
  enrollNow() {
    const student = this.students.find(s => s.id === this.selectedStudentId);
    const course = this.courses.find(c => c.id === this.selectedCourseId);

    if (!student || !course) {
      alert("❌ Select valid student and course");
      return;
    }

    const newEnrollment = new EnrollmentModel(
      this.enrollments.length + 1,
      student,
      course,
      "ACTIVE"
    );

    this.enrollments.push(newEnrollment);

    alert(`✅ ${student.name} enrolled in ${course.title}`);
  }

  // ✅ Remove Enrollment
  removeEnrollment(id: number) {
    this.enrollments = this.enrollments.filter(e => e.id !== id);
  }
}
