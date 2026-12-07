"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { registerSchema, type RegisterInput } from "@/schemas/auth";

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "USER" }
  });

  const onSubmit = async (values: RegisterInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { error?: string } | null;
        setServerError(payload?.error ?? "Could not create your account. Please try again later.");
        return;
      }

      router.push("/login");
    } catch {
      setServerError("Could not connect to the server. Please check your connection and try again.");
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
        <input className="input" {...register("name")} />
        {errors.name ? <p className="form-error">{errors.name.message}</p> : null}
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
        <input className="input" type="email" {...register("email")} />
        {errors.email ? <p className="form-error">{errors.email.message}</p> : null}
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
        <div className="relative"><input className="input pr-12" type={showPassword ? "text" : "password"} autoComplete="new-password" {...register("password")} /><button type="button" className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 hover:text-slate-800" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>
        {errors.password ? (
          <p className="form-error">{errors.password.message}</p>
        ) : null}
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Account type</label>
        <select className="input" {...register("role")}>
          <option value="USER">Buyer</option>
          <option value="DEALER">Dealer</option>
        </select>
      </div>
      {serverError ? <p className="form-error" role="alert">{serverError}</p> : null}
      <Button className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
