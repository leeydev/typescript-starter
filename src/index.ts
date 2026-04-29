interface User {
  id: number;
  name: string;
}

const users: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

function greetUser(user: User): string {
  return `Hello, ${user.name}!`;
}

users.forEach(user => console.log(greetUser(user)));
