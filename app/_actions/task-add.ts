'use server'
import { AddTaskFormSchema, AddTaskFormState } from '../_lib/definitions'
import { getAuth } from "../_auth/cookie";
import { addTaskByUser } from "../_lib/task"
import { revalidatePath } from 'next/cache'

export default async function taskAdd(state: AddTaskFormState, formData: FormData) {
  // validate data form
  const validatedFields = AddTaskFormSchema.safeParse({
    name: formData.get('name'),
    priority: formData.get('priority'),
  })
  // invalid data
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }
  try {
    const { user } = await getAuth();
    const task = await addTaskByUser(validatedFields.data.name, validatedFields.data.priority, user.id)
    if (!task) {
      return {
        message: 'An error occurred while creating your task.',
      }
    }
    revalidatePath('/home')
    revalidatePath('/home/today')
    return {message: 'Success'}
  } catch (error) {
    console.error('Failed to create task:', error)
    return { message: 'Failed to create task' }
  }
}