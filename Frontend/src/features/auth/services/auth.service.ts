import axiosInstance from "@/api/axios-instance";
import type { LoginInput, SignupInput, VerificationInput } from "../types";

export const authService = {
  login: (input: LoginInput) => axiosInstance.post("/auth/login", input),
  signup: (input: SignupInput) => axiosInstance.post("/auth/signup", input),
  verifyOtp: (input: VerificationInput & { email: string }) =>
    axiosInstance.post("/auth/verify", input),
  refresh: () => axiosInstance.post("/auth/refresh-token"),
};
