import { BaseModel } from './base.model';
import { StudentModel } from './student.model';
import { CourseModel } from './course.model';

export class EnrollmentModel extends BaseModel {
  constructor(
    id: number,
    public student: StudentModel,
    public course: CourseModel,
    public status: 'ACTIVE' | 'COMPLETED' | 'DROPPED',
    public enrolledOn: string,
  ) {
    super(id);
  }

  isActive(): boolean {
    return this.status === 'ACTIVE';
  }
}
