import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CourseModel } from '../models/course.model';
import { CourseService } from '../services/course.service';
import { SearchFilterPipe } from '../pipes/search-filter.pipe';
import { LowSeatsHighlightDirective } from '../directives/low-seats-highlight.directive';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchFilterPipe, LowSeatsHighlightDirective, CurrencyPipe],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseListComponent implements OnInit {
  courses: CourseModel[] = [];
  filterQuery = '';
  loading = true;

  constructor(private readonly courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
