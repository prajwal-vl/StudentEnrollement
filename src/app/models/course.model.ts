import { BaseModel } from './base.model';

export class CourseModel extends BaseModel {
  constructor(
    id: number,
    public title: string,
    public description: string,
    public credits: number,
    public department: string,
    public totalSeats: number,
    public availableSeats: number,
    public fee: number,
  ) {
    super(id);
  }

  getSummary(): string {
    return `${this.title} (${this.department}) - ${this.credits} credits`;
  }

  isLowAvailability(): boolean {
    return this.availableSeats <= 2;
  }
}
