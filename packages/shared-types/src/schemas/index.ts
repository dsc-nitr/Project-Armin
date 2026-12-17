import { z } from "zod";

export const HealthCheckSchema = z.object({
  status: z.enum(["ok", "degraded"]),
  timestamp: z.string(),
});

export type HealthCheck = z.infer<typeof HealthCheckSchema>;
