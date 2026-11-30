import express from 'express';
import { coursesRouter } from './routes/courses.routes.js';

export const app = express();

app.use(express.json());

app.use('/api/v1/courses', coursesRouter);
