export abstract class BaseModel {
  constructor(
    public readonly id: number,
    public createdAt: Date = new Date()
  ) {}

  getAgeInDays(): number {
    const now = new Date();
    const diff = now.getTime() - this.createdAt.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }
}
