import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constant/route-constant";
import { authService } from "../services/auth.service";
import { useAuthFlowStore } from "../hooks/use-auth-flow";

export default function VerificationPage() {
  const [otp, setOtp] = useState("");
  const email = useAuthFlowStore((state) => state.email);
  const clearEmail = useAuthFlowStore((state) => state.clearEmail);
  const navigate = useNavigate();

  useEffect(() => {
    if (!email) {
      toast.error("No email found. Please sign up again.");
      navigate(ROUTES.SIGNUP);
    }
  }, [email, navigate]);

  const handleVerify = async () => {
    if (!email || !/^\d{6}$/.test(otp)) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      const response = await authService.verifyOtp({ email, otp });
      const accessToken =
        response.data?.data?.access_token ?? response.data?.access_token;
      if (typeof accessToken !== "string") {
        throw new Error("The server did not return an access token.");
      }
      sessionStorage.setItem("accessToken", accessToken);
      clearEmail();
      toast.success("OTP verified successfully.");
      navigate(ROUTES.USER_DASHBOARD.OVERVIEW);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "OTP verification failed");
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-md space-y-6 rounded-xl bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Verify Your Account</h2>
          <p className="mt-1 text-sm text-gray-500">
            Enter the 6-digit code sent to{" "}
            <span className="font-medium">{email}</span>
          </p>
        </div>
        <InputOTP maxLength={6} value={otp} onChange={setOtp} className="mx-auto">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <Button className="w-full" onClick={handleVerify}>
          Verify
        </Button>
      </div>
    </div>
  );
}
