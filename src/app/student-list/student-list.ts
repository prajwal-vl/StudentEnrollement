import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentModel } from '../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent {

  students: StudentModel[] = [
    new StudentModel(1, 'Prajwal', 'prajwal@email.com', 20),
    new StudentModel(2, 'Abhijith', 'abhijith@email.com', 21),
    new StudentModel(3, 'Sharon', 'sharon@email.com', 19),
    new StudentModel(4, 'Adithya', 'Adi@email.com', 22),
  ];

  showTable: boolean = true;

  toggleTable() {
    this.showTable = !this.showTable;
  }

  getStudentType(age: number): string {
    return age >= 21 ? 'Senior' : 'Junior';
  }
}
