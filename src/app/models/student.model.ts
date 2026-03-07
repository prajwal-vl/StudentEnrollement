import { BaseModel } from './base.model';

export class StudentModel extends BaseModel {
  constructor(
    id: number,
    public name: string,
    public email: string,
    public age: number,
    public department: string,
    public joinedOn: string,
  ) {
    super(id);
  }

  getInfo(): string {
    return `${this.name} (${this.email})`;
  }
}
