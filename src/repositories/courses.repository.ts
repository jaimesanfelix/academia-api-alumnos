// src/repositories/courses.repository.ts (de momento, solo findMany)
import { prisma } from '../db.js';

export const coursesRepository = {
  findMany: async (params: {}) => {
    return await prisma.course.findMany({});
  },
};
