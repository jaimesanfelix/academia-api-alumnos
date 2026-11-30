// src/schemas/course.schema.ts (de momento, solo el del listado)
import { z } from 'zod';

export const listCoursesQuerySchema = z.object({
  // ✍️ a mano: page, pageSize y categoryId, con z.coerce
});

export type ListCoursesQuery = z.infer<typeof listCoursesQuerySchema>;
