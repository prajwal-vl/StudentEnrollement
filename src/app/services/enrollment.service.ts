import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { EnrollmentModel } from '../models/enrollment.model';
import { StudentModel } from '../models/student.model';
import { CourseModel } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private readonly enrollments$ = new BehaviorSubject<EnrollmentModel[]>([]);

  getEnrollments(): Observable<EnrollmentModel[]> {
    return this.enrollments$.asObservable();
  }

  enrollStudent(student: StudentModel, course: CourseModel): void {
    const current = this.enrollments$.value;
    const enrollment = new EnrollmentModel(
      current.length + 1,
      student,
      course,
      'ACTIVE',
      new Date().toISOString(),
    );

    this.enrollments$.next([...current, enrollment]);
  }

  dropEnrollment(id: number): void {
    this.enrollments$.next(this.enrollments$.value.filter((enrollment) => enrollment.id !== id));
  }
}
