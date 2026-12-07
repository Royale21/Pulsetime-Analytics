import { z } from "zod";

/**
 * Single, validated entry-point for environment variables.
 * Only NEXT_PUBLIC_* vars are safe to read on the client.
 */
const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:4000/api"),
  NEXT_PUBLIC_REALTIME_URL: z.string().optional(),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_REALTIME_URL: process.env.NEXT_PUBLIC_REALTIME_URL,
});

if (!parsed.success) {
  // Failing fast at boot beats mysterious runtime fetch failures.
  throw new Error(`Invalid environment: ${parsed.error.message}`);
}

export const env = parsed.data;
