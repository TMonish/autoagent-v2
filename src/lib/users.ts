import bcrypt from "bcryptjs";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

const globalForUsers = globalThis as unknown as {
  users: User[] | undefined;
};

const users: User[] = globalForUsers.users ?? [];

if (process.env.NODE_ENV !== "production") {
  globalForUsers.users = users;
}

export function findUserByEmail(email: string): User | undefined {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}

export async function createUser(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const existing = findUserByEmail(email);
  if (existing) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user: User = {
    id: crypto.randomUUID(),
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
  };

  users.push(user);
  return user;
}
