import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { CourseModel } from '../models/course.model';

interface CourseDto {
  id: number;
  title: string;
  description: string;
  credits: number;
  department: string;
  totalSeats: number;
  availableSeats: number;
  fee: number;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  constructor(private readonly http: HttpClient) {}

  getCourses(): Observable<CourseModel[]> {
    return this.http.get<CourseDto[]>('/mock-data/courses.json').pipe(
      map((courses) => courses.map((course) => this.mapToCourseModel(course))),
    );
  }

  private mapToCourseModel(course: CourseDto): CourseModel {
    return new CourseModel(
      course.id,
      course.title,
      course.description,
      course.credits,
      course.department,
      course.totalSeats,
      course.availableSeats,
      course.fee,
    );
  }
}
