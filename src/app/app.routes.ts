import { Routes } from '@angular/router';

import { StudentListComponent } from './student-list/student-list';
import { CourseListComponent } from './course-list/course-list';
import { EnrollStudentComponent } from './enroll-student/enroll-student';
import { StudentDetailComponent } from './student-detail/student-detail';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'students', pathMatch: 'full' },
  { path: 'students', component: StudentListComponent },
  { path: 'students/:id', component: StudentDetailComponent },
  { path: 'courses', component: CourseListComponent },
  { path: 'enroll', component: EnrollStudentComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'students' },
];
