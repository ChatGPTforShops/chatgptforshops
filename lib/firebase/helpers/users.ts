import { db } from '../config';
import { COLLECTIONS, User } from '../collections';
import { Timestamp } from 'firebase-admin/firestore';
import { hashPassword } from '@/lib/utils/encryption';

/**
 * Create new user
 */
export async function createUser(data: {
  email: string;
  name: string;
  password?: string;
  image?: string;
}): Promise<User> {
  const userRef = db.collection(COLLECTIONS.USERS).doc();

  const user: User = {
    id: userRef.id,
    email: data.email,
    name: data.name,
    emailVerified: false,
    image: data.image || null,
    password: data.password ? await hashPassword(data.password) : null,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };

  await userRef.set(user);
  return user;
}

/**
 * Get user by ID
 */
export async function getUserById(userId: string): Promise<User | null> {
  const doc = await db.collection(COLLECTIONS.USERS).doc(userId).get();

  if (!doc.exists) {
    return null;
  }

  return doc.data() as User;
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<User | null> {
  const snapshot = await db
    .collection(COLLECTIONS.USERS)
    .where('email', '==', email)
    .limit(1)
    .get();

  if (snapshot.empty) {
    return null;
  }

  return snapshot.docs[0].data() as User;
}

/**
 * Update user
 */
export async function updateUser(
  userId: string,
  data: Partial<Omit<User, 'id' | 'createdAt'>>
): Promise<void> {
  await db
    .collection(COLLECTIONS.USERS)
    .doc(userId)
    .update({
      ...data,
      updatedAt: Timestamp.now(),
    });
}

/**
 * Delete user
 */
export async function deleteUser(userId: string): Promise<void> {
  await db.collection(COLLECTIONS.USERS).doc(userId).delete();
}

/**
 * Verify user email
 */
export async function verifyUserEmail(userId: string): Promise<void> {
  await db.collection(COLLECTIONS.USERS).doc(userId).update({
    emailVerified: true,
    updatedAt: Timestamp.now(),
  });
}
