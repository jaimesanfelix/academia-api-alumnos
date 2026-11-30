import { coursesRepository } from '../repositories/courses.repository.js';

export const coursesService = {
  listCourses: async () => {
    return await coursesRepository.findMany([]);
  },
};
