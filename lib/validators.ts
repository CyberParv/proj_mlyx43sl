import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email(),
  phone: z.string().min(7).max(30).optional().or(z.literal("")),
  projectType: z.string().min(2).max(50),
  budget: z.string().max(50).optional().or(z.literal("")),
  timeline: z.string().max(50).optional().or(z.literal("")),
  message: z.string().min(10).max(2000),
});
