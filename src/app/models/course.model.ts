import { BaseModel } from "./base.model";

export class CourseModel extends BaseModel {
  constructor(
    id: number,
    public title: string,
    public description: string,
    public credits: number
  ) {
    super(id);
  }

  getSummary(): string {
    return `${this.title} - ${this.credits} credits`;
  }
}
