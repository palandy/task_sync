'use server'
import { prisma } from "../_lib/prisma";
import { revalidatePath } from 'next/cache'

export default async function statusToggle(taskId: string, completed: boolean) {
  try {
    const task = await prisma.task.update({
        where: {id: taskId},
        data: {completed: completed}
    })
    if (!task) {
        return {
          message: 'An error occurred while update your task.',
        }
      }
   
    console.log("status toggle success.")
    revalidatePath('/home')
    revalidatePath('/today')
    return {message: 'Success'}
  } catch (error) {
    console.error('Failed to update task:', error)
    return { message: 'Failed to update task' }
  }
}