import { z } from 'zod';

export const todoTextSchema = z
  .string()
  .trim()
  .min(1, 'Add at least 1 character')
  .max(255, 'Up to 255 characters');

export const todoFormSchema = z.object({
  text: todoTextSchema,
});

export type TodoFormValues = z.infer<typeof todoFormSchema>;
