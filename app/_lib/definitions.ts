import * as z from 'zod'

export const SignFormSchema = z.object({
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { error: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
    .regex(/[0-9]/, { error: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      error: 'Contain at least one special character.',
    })
    .trim(),
})

export const AddTaskFormSchema = z.object({
  name: z
    .string()
    .min(1, { error: 'Be at least 1 characters long' })
    .trim(),
  priority: z
    .literal(['High', 'Medium', 'Low'], { error: 'Choose a priority' })
})

export type AddTaskFormState =
  | {
    errors?: {
      name?: string[]
      priority?: string[]
    }
    message?: string
  }
  | undefined

export type typeTask = {
  priority: string;
  id: string;
  userId: string;
  title: string;
  description: string | null;
  completed: boolean;
  created: Date;
}

export type typeUser = {
  email: string;
  password: string;
  name: string | null;
  id: string;
  avatar: string | null;
}

export const SettingsFormShema = z.object({
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { error: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
    .regex(/[0-9]/, { error: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, { error: 'Contain at least one special character.'})
    .trim(),
  name: z.string().min(1, {error: 'Be at least 1 characters long'}).trim(),
  workInterval: z.number({error: "Must be a number."}).positive({error: "Must be a positive number."}).int({error: 'Must be a integer number.'}),
  breakInterval: z.number({error: "Must be a number."}).positive({error: "Must be a positive number."}).int({error: 'Must be a integer number.'}),
  countInterval: z.number({error: "Must be a number."}).positive({error: "Must be a positive number."}).int({error: 'Must be a integer number.'}),
})

export type FormState =
  | {
    errors?: {
      email?: string[]
      password?: string[]
      name?: string[]
      workInterval?: string[]
      breakInterval?: string[]
      countInterval?: string[]
    }
    message?: string
  }
  | undefined

export type typePomodoro = {
  workInterval: number;
  breakInterval: number;
  countInterval: number;
  id: string;
}