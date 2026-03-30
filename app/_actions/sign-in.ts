"use server";
import { SignFormSchema, FormState } from "../_lib/definitions";
import { prisma } from "../_lib/prisma";
import { verifyPasswordHash } from "../_auth/password";
import { generateRandomSessionToken, createSession } from "../_auth/session";
import { setSessionCookie } from "../_auth/cookie";
import { redirect } from "next/navigation";

export const signIn = async (state: FormState, formData: FormData) => {
  //   verify
  const validatedFields = SignFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  // TODO: ORM/Database
  // get user by email
  try {
    const user = await prisma.user.findUnique({
      where: { email: validatedFields.data.email },
    });
    // TODO: if user does not exist, return error
    if (!user) {
      return {
        message: "Incorrect email or password",
      };
    }
    // verify password
    const validPassword = await verifyPasswordHash(
      user.password,
      validatedFields.data.password
    );
    // TODO: if password is invalid, return error
    if (!validPassword) {
      return {
        message: "Incorrect email or password",
      };
    }
    // create session of user
    const sessionToken = generateRandomSessionToken();
    const session = await createSession(sessionToken, user.id);
    // install session token of user
    await setSessionCookie(sessionToken, session.expiresAt);
  } catch (error) {
    // TODO: add error feedback yourself

    // TODO: add error handling if user email is already taken
    return {
      message: "That user email is already taken",
    };
  }
  // to redirect the user to the home page
  redirect("/home");
};
