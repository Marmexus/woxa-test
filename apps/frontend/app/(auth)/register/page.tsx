"use client";

import ButtonSwitcher from "@/components/auth/ButtonSwitcher";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerSchema, RegisterSchema } from "@/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

export default function RegisterInput() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      agreeToTerms: false,
    },
  });

  async function onSubmit(value: RegisterSchema) {
    setError(null);
    setIsSubmitting(true);
    const response = await fetch("/api/register", {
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
    router.push("/login");
  }

  return (
    <div className="flex min-h-screen">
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
          src="/sign-up.png"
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
            <h1 className="text-2xl font-bold">Get Started Now</h1>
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
                  autoComplete="off"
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
          <Controller
            name="agreeToTerms"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="agree-to-terms" className="font-normal">
                  <Checkbox
                    id="agree-to-terms"
                    name={field.name}
                    aria-invalid={fieldState.invalid}
                    checked={field.value}
                    onCheckedChange={(checked) => {
                      field.onChange(checked);
                    }}
                  />
                  agree to terms & policy
                </FieldLabel>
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
              "Register"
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
