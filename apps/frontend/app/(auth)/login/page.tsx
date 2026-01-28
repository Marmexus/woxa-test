"use client";

import ButtonSwitcher from "@/components/auth/ButtonSwitcher";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginSchema, LoginSchema } from "@/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

export default function LoginInput() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(value: LoginSchema) {
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(value),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        setIsSubmitting(false);
        return;
      }
      setIsSubmitting(false);
      router.refresh();
    } catch (error) {
      console.error(error);
      setError("An error occurred while logging in");
      setIsSubmitting(false);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen">
      <Logo className="hidden lg:flex absolute top-4 left-4 z-10" />
      <div className="relative hidden lg:flex flex-1 items-center justify-center">
        <Image
          src="/decorative-bg.png"
          alt="Decorative Background"
          width={500}
          height={500}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <Image
          src="/sign-in.png"
          alt="Auth Background"
          width={540}
          height={540}
          className="object-contain max-w-md"
        />
      </div>
      <div className="relative bg-white flex-1 flex flex-col items-center justify-start lg:justify-center px-3 z-10">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full max-w-md flex flex-col gap-6 lg:gap-4"
        >
          <ButtonSwitcher />
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-sm text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>
          <Controller
            name="username"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1">
                <FieldLabel
                  htmlFor={field.name}
                  className="font-normal text-xs"
                >
                  Username
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your username"
                  className="bg-white h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-xs" />
                )}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="gap-1">
                <FieldLabel
                  htmlFor={field.name}
                  className="font-normal text-xs"
                >
                  Password
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your password"
                  autoComplete="off"
                  type="password"
                  className="bg-white h-10"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-xs" />
                )}
              </Field>
            )}
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className="text-xl lg:text-base font-medium tracking-wider py-5"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              "Login"
            )}
          </Button>
          {error && <p className="text-center text-sm text-red-500">{error}</p>}
        </form>
        <Image
          src="/decorative-bg.png"
          alt="Decorative Background"
          width={500}
          height={500}
          className="lg:hidden absolute top-0 left-0 w-full h-full object-cover -z-10"
        />
      </div>
    </div>
  );
}
