import "server-only";
import bcrypt from "bcryptjs";

const COST = 12;

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, COST);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/** Used when the user does not exist, so response timing does not reveal valid emails. */
export const DUMMY_HASH = "$2b$12$wJwPUczDrFky9qSQPMwvju3ladaHb6LhFs9FJfwBE2TJhenY4UnVy";

/** Password policy shared by the setup script, user management and password change. */
export const PASSWORD_MIN_LENGTH = 12;
