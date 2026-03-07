import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { StudentModel } from '../models/student.model';

interface StudentDto {
  id: number;
  name: string;
  email: string;
  age: number;
  department: string;
  joinedOn: string;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  constructor(private readonly http: HttpClient) {}

  getStudents(): Observable<StudentModel[]> {
    return this.http.get<StudentDto[]>('/mock-data/students.json').pipe(
      map((students) => students.map((student) => this.mapToStudentModel(student))),
    );
  }

  getStudentById(id: number): Observable<StudentModel | undefined> {
    return this.getStudents().pipe(map((students) => students.find((student) => student.id === id)));
  }

  private mapToStudentModel(student: StudentDto): StudentModel {
    return new StudentModel(
      student.id,
      student.name,
      student.email,
      student.age,
      student.department,
      student.joinedOn,
    );
  }
}
