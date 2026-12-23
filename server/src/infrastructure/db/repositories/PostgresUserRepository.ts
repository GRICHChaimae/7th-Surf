import { UserRepository } from "../../../domain/ports/UserRepository";
import { User, CreateUser } from "../../../domain/entities/User";
import { eq } from "drizzle-orm";
import { db } from "../connection";
import { users } from "../schema";

export class PostgresUserRepository implements UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const [row] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!row) return null;

    return {
      id: row.id,
      firstName: row.firstname,
      lastName: row.lastname,
      email: row.email,
      password: row.password,
      role: row.role,
    };
  }

  async findById(id: string): Promise<User | null> {
    const [row] = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    if (!row) return null;

    return {
      id: row.id,
      firstName: row.firstname,
      lastName: row.lastname,
      email: row.email,
      password: row.password,
      role: row.role,
    };
  }

  async save(user: CreateUser): Promise<void> {
    await db.insert(users).values({
      firstname: user.firstName,
      lastname: user.lastName,
      email: user.email,
      password: user.password,
    });
  }
}
