import { z } from 'zod';

const envSchema = z.object({
  VITE_API_BASE_URL: z.url(),
});

export function parseEnv(source: unknown) {
  return envSchema.parse(source);
}
