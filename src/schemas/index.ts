import { z } from 'zod';

export const FlavorSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  isActive: z.boolean()
});

export const CreateFlavorSchema = FlavorSchema.omit({ id: true });