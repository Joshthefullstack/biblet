export interface IHost {
  id: string;
  email: string;
  passwordHash: string;
  displayName: null | string;
  createdAt: Date;
  updatedAt: Date;
}