import { User } from '../types/user';

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidUser(user: Partial<User>): user is User {
  return user.id !== undefined && user.name !== undefined && user.email !== undefined;
}
