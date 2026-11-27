export interface IHost {
  id: string;
  email: string;
  password_hash: string;
  display_name: null | string;
  createdAt: Date;
  updatedAt: Date;
}