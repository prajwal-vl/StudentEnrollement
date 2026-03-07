import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { StudentModel } from '../models/student.model';
import { StudentService } from '../services/student.service';
import { SearchFilterPipe } from '../pipes/search-filter.pipe';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SearchFilterPipe, DatePipe],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentListComponent implements OnInit {
  students: StudentModel[] = [];
  filterQuery = '';
  loading = true;

  constructor(private readonly studentService: StudentService) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe({
      next: (students) => {
        this.students = students;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
