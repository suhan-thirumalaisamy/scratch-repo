import { z } from 'zod';

export const TodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().optional(),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).default('PENDING'),
  expectedCompletionTime: z.string().datetime().optional().nullable(),
  completionTime: z.string().datetime().optional().nullable(),
});

export type TodoInput = z.infer<typeof TodoSchema>;

export const UpdateTodoSchema = TodoSchema.partial();
export type UpdateTodoInput = z.infer<typeof UpdateTodoSchema>;
