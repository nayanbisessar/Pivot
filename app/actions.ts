'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getTasks() {
  return await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });
}

export async function createTask(formData: FormData) {
  const title = formData.get('title') as string;
  if (!title || title.trim() === '') return;

  await prisma.task.create({
    data: {
      title,
      status: 'TODO',
    },
  });

  revalidatePath('/');
}

export async function deleteTask(id: string) {
  await prisma.task.delete({
    where: { id },
  });

  revalidatePath('/');
}