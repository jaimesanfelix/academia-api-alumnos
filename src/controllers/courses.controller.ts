import type { Request, Response } from 'express';

export const coursesController = {
  list: async (req: Request, res: Response) => {
    await res.json([]);
  },
};
