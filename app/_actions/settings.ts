'use server'
import { prisma } from "../_lib/prisma";
import { FormState, SettingsFormShema } from "../_lib/definitions";
import { hashPassword } from '../_auth/password';
import { generateRandomSessionToken, createSession } from '../_auth/session';
import { setSessionCookie } from '../_auth/cookie';

export async function getPomodoro() {
  let pomodoro = await prisma.pomodoro.findFirst({});
  if (!pomodoro) {
    pomodoro = await prisma.pomodoro.create({
      data: {}
    })
  }
  return pomodoro
}

export async function setSettings(state: FormState, formData: FormData) {
  const id = formData.get('id') || ''
  const validatedFields = SettingsFormShema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    name: formData.get('name'),
    workInterval: Number(formData.get('workInterval')),
    breakInterval: Number(formData.get('breakInterval')),
    countInterval: Number(formData.get('countInterval')),
  })
  if (!validatedFields.success) {
    console.log(validatedFields.error.flatten().fieldErrors)
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  try {
    const pomodoro = await getPomodoro()
    const newPomodoro = await prisma.pomodoro.update({
      where: { id: pomodoro.id },
      data: {
        workInterval: validatedFields.data.workInterval,
        breakInterval: validatedFields.data.breakInterval,
        countInterval: validatedFields.data.countInterval
      },
    })
    if (!newPomodoro) {
      return {
        message: "Incorrect intervals",
      }
    }
    // hashed password
    const hashedPassword = await hashPassword(validatedFields.data.password)
    if (typeof(id) == 'string') {
      const user = await prisma.user.update({
        where: {id: id},
        data: {email: validatedFields.data.email, password: hashedPassword, name: validatedFields.data.name}
      })
      if (!user) {
        return {
          message: 'An error occurred while updating your account.',
        }
      }
      // create session
      const sessionToken = generateRandomSessionToken();
      const session = await createSession(sessionToken, user.id);
      // create user cookie
      await setSessionCookie(sessionToken, session.expiresAt);
      return {
        message: "Success",
      }
    }
  } catch (error) {
    return {
      message: "Error"
    }
  }
}
