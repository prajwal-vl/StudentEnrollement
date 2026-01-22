import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseModel } from '../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseListComponent {

  courses: CourseModel[] = [
    new CourseModel(101, 'Angular Basics', 'Intro to Angular', 4),
    new CourseModel(102, 'TypeScript Advanced', 'OOP + Type Safety', 3),
    new CourseModel(103, 'Web Development', 'HTML CSS JS', 5),
    new CourseModel(104, 'Database Fundamentals', 'Intro to Databases', 3),
    new CourseModel(105, 'Backend with Node.js', 'Server-side Development', 4),
  ];

  selectedCourseId: number | null = null;

  selectCourse(courseId: number) {
    this.selectedCourseId = courseId;
  }
}
