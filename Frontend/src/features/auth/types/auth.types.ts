import type { z } from "zod";
import {
  loginSchema,
  signupSchema,
  verificationSchema,
} from "../schemas/auth.schema";

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type VerificationInput = z.infer<typeof verificationSchema>;
