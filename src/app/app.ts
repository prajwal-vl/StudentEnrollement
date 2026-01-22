import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { StudentModel } from './models/student.model';
import { CourseModel } from './models/course.model';
import { EnrollmentModel } from './models/enrollment.model';
import { NavbarComponent } from './navbar/navbar';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  enrollment!: EnrollmentModel;

  ngOnInit(): void {

    const student = new StudentModel(
      1,
      'Prajwal',
      'prajwal@email.com',
      20
    );

    const course = new CourseModel(
      101,
      'Angular Basics',
      'Introduction to Angular',
      4
    );

    this.enrollment = new EnrollmentModel(
      5001,
      student,
      course,
      'ACTIVE'
    );

    console.log(this.enrollment.isActive()); // true
  }
}
