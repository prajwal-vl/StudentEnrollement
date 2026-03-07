import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { StudentModel } from '../models/student.model';
import { CourseModel } from '../models/course.model';
import { EnrollmentModel } from '../models/enrollment.model';
import { StudentService } from '../services/student.service';
import { CourseService } from '../services/course.service';
import { EnrollmentService } from '../services/enrollment.service';

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, DatePipe],
  templateUrl: './enroll-student.html',
  styleUrl: './enroll-student.css',
})
export class EnrollStudentComponent implements OnInit {
  students: StudentModel[] = [];
  courses: CourseModel[] = [];
  enrollments: EnrollmentModel[] = [];

  selectedStudentId?: number;
  selectedCourseId?: number;

  addCourseModel = {
    title: '',
    description: '',
    credits: 3,
    department: '',
  };

  private readonly formBuilder = inject(FormBuilder);

  readonly studentForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    age: [18, [Validators.required, Validators.min(16), Validators.max(60)]],
    department: ['', [Validators.required]],
  });

  constructor(
    private readonly studentService: StudentService,
    private readonly courseService: CourseService,
    private readonly enrollmentService: EnrollmentService,
  ) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe((students) => {
      this.students = students;
      this.selectedStudentId = students[0]?.id;
    });

    this.courseService.getCourses().subscribe((courses) => {
      this.courses = courses;
      this.selectedCourseId = courses[0]?.id;
    });

    this.enrollmentService.getEnrollments().subscribe((enrollments) => {
      this.enrollments = enrollments;
    });
  }

  addStudent(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const value = this.studentForm.getRawValue();
    const student = new StudentModel(
      this.students.length + 1,
      value.name ?? '',
      value.email ?? '',
      value.age ?? 18,
      value.department ?? '',
      new Date().toISOString(),
    );

    this.students = [...this.students, student];
    this.selectedStudentId = student.id;
    this.studentForm.reset({ age: 18 });
  }

  addCourse(): void {
    if (!this.addCourseModel.title || !this.addCourseModel.department) {
      return;
    }

    const course = new CourseModel(
      this.courses.length + 101,
      this.addCourseModel.title,
      this.addCourseModel.description,
      this.addCourseModel.credits,
      this.addCourseModel.department,
      30,
      30,
      12000,
    );

    this.courses = [...this.courses, course];
    this.selectedCourseId = course.id;
    this.addCourseModel = { title: '', description: '', credits: 3, department: '' };
  }

  enrollNow(): void {
    const student = this.students.find((item) => item.id === this.selectedStudentId);
    const course = this.courses.find((item) => item.id === this.selectedCourseId);

    if (!student || !course) {
      return;
    }

    this.enrollmentService.enrollStudent(student, course);
  }

  removeEnrollment(id: number): void {
    this.enrollmentService.dropEnrollment(id);
  }
}
