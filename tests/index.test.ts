import { greetUser, findUserById, isValidEmail } from '../src/index';
import { User } from '../src/types/user';

describe('TypeScript Starter', () => {
  test('greetUser returns proper greeting', () => {
    const user: User = { id: 1, name: 'Test', email: 'test@test.com', role: 'user' };
    expect(greetUser(user)).toBe('Hello, Test! You are a user.');
  });

  test('findUserById finds correct user', () => {
    const user = findUserById(1);
    expect(user?.name).toBe('Alice');
  });

  test('isValidEmail validates emails', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('invalid')).toBe(false);
  });
});
