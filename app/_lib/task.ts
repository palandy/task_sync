import { prisma } from "./prisma";

function setDates(period: string) {
  const today = new Date();
  const startOfDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  switch (period) {
    case 'today':
      const nextDay = new Date(startOfDay.getTime() + 86400000); // Добавляем один полный день
      return {startOfDay, nextDay}
    case 'week':
      const weekAgo = new Date(startOfDay.getDate()- 7);
      return {weekAgo, today}
  }
}

export async function getAllTasksByUserId(userId: string) {
  return await prisma.task.findMany({
    where: { userId: userId },
  });
}

export async function getCountAllTasksByUserId(userId: string) {
  return await prisma.task.count({
    where: { userId: userId },
  });
}

export async function getCompletedTasksByUserId(userId: string) {
  return await prisma.task.findMany({
    where: { userId: userId, completed: true },
  });
}

export async function getCountCompletedTasksByUserId(userId: string) {
  return await prisma.task.count({
    where: { userId: userId, completed: true },
  });
}

export async function getTodayTasksByUserId(userId: string) {
  const dates = setDates('today')
  return await prisma.task.findMany({
    where: {
      userId: userId,
      created: {
        gte: dates.startOfDay,
        lt: dates.nextDay
      },
    },
  });
}

export async function getCountTodayTasksByUserId(userId: string) {
  const dates = setDates('today')
  return await prisma.task.count({
    where: {
      userId: userId,
      created: {
        gte: dates.startOfDay,
        lt: dates.nextDay
      },
    },
  });
}

export async function getWeekTasksByUserId(userId: string) {
  const dates = setDates('week')
  return await prisma.task.findMany({
    where: {
      userId: userId,
      created: {
        gte: dates.weekAgo, // Start of date range
        lte: dates.today, // End of date range
      },
    },
  });
}

export async function getCountWeekTasksByUserId(userId: string) {
  const dates = setDates('week')
  return await prisma.task.count({
    where: {
      userId: userId,
      created: {
        gte: dates.weekAgo, // Start of date range
        lte: dates.today, // End of date range
      },
    },
  });
}

export async function addTaskByUser(title: string, priority: string, userId: string) {
  return await prisma.task.create({
    data: { title: title, priority: priority, userId: userId}
  })
}

