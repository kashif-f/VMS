export class UserModel {
  constructor(
    public username: string,
    public userid: number,
    public password?: string,
    public designation?: string,
    public name?: string,
    public role?: number) {
  }
}
