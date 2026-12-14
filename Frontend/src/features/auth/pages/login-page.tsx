import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constant/route-constant";
import { loginSchema } from "../schemas/auth.schema";
import type { LoginInput } from "../types";
import { authService } from "../services/auth.service";
import { useAuthFlowStore } from "../hooks/use-auth-flow";

export default function LoginPage() {
  const navigate = useNavigate();
  const setEmail = useAuthFlowStore((state) => state.setEmail);
  const [loading, setLoading] = useState(false);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: LoginInput) => {
    setLoading(true);
    try {
      await authService.login(data);
      setEmail(data.email);
      toast.success("OTP sent to your email");
      navigate(ROUTES.VERIFY_OTP);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to start login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Log In - API Train</title>
      </Helmet>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="max-w-sm w-full space-y-6 rounded-xl bg-white p-6 shadow-none"
        >
          <h2 className="text-center text-xl font-bold">Login</h2>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="you@example.com"
                    {...field}
                    disabled={loading}
                    className="rounded-none font-bold"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            className="w-full rounded-none hover:bg-pink-500"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader className="h-4 w-4 animate-spin" />
                Sending...
              </span>
            ) : (
              "Send OTP"
            )}
          </Button>
        </form>
      </Form>
    </>
  );
}
