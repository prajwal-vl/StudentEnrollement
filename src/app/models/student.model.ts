import { BaseModel } from "./base.model";

export class StudentModel extends BaseModel {
  constructor(
    id: number,
    public name: string,
    public email: string,
    public age: number
  ) {
    super(id); // parent class constructor
  }

  getInfo(): string {
    return `${this.name} (${this.email})`;
  }
}
