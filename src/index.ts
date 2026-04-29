import { User } from './types/user';
import { isValidEmail, isValidUser } from './utils/validator';

const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@test.com', role: 'admin' },
  { id: 2, name: 'Bob', email: 'bob@test.com', role: 'user' }
];

function greetUser(user: User): string {
  return `Hello, ${user.name}! You are a ${user.role}.`;
}

function findUserById(id: number): User | undefined {
  return users.find(u => u.id === id);
}

users.forEach(user => console.log(greetUser(user)));

if (isValidEmail('test@example.com')) {
  console.log('Valid email!');
}

export { User, greetUser, findUserById, isValidEmail, isValidUser };
