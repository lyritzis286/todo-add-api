import { z } from 'zod';

export const todoTextSchema = z
  .string()
  .trim()
  .min(1, '')
  .max(255, 'Up to 255 characters');

export const todoFormSchema = z.object({
  text: todoTextSchema,
});
