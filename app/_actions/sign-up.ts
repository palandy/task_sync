'use server'
import { SignFormSchema, FormState } from '../_lib/definitions'
import { hashPassword } from '../_auth/password';
import { prisma } from '../_lib/prisma';
import { generateRandomSessionToken, createSession } from '../_auth/session';
import { setSessionCookie } from '../_auth/cookie';
import { redirect } from 'next/navigation';

export async function signUp (state: FormState, formData: FormData) {
  // validate data form
  const validatedFields = SignFormSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })
  // invalid data
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }
  // 
  try {
    // hashed password
    const hashedPassword = await hashPassword(validatedFields.data.password)
    // create login
    const user = await prisma.user.create({
      data: {
        email: validatedFields.data.email,
        password: hashedPassword,
      },
    });
    // invalid login
    if (!user) {
      return {
        message: 'An error occurred while creating your account.',
      }
    }
    // create session
    const sessionToken = generateRandomSessionToken();
    const session = await createSession(sessionToken, user.id);
    // create user cookie
    await setSessionCookie(sessionToken, session.expiresAt);
  } catch (error) {
    // error
    return {
        message: "error:" + error,
      }
  }
  // redirect
  redirect('/home');
};

