"use client";

import "reflect-metadata";
import Image from "next/image";
import Link from "next/link";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);
const inputBoxClass =
  "flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#e4eaf2] bg-white px-3 focus-within:border-[#246bfd] focus-within:outline-2 focus-within:outline-[#edf4ff]";
const inputClass =
  "w-full min-w-0 bg-transparent p-0 text-[13px] text-[#142b49] outline-none placeholder:text-[#65758b]";
const errorClass =
  "mt-1.5 block rounded-md bg-[#fef3f2] px-2.5 py-2 text-xs leading-[1.4] text-[#b42318]";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver,
    mode: "onTouched",
    defaultValues: new LoginDto(),
  });
  const role = useWatch({ control, name: "role" });

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={handleSubmit(() => window.alert("Ready to send to backend"))}
    >
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="mb-2 block text-[13px] font-semibold text-[#142b49]">
          I’m signing in as a
        </legend>
        <div className="flex gap-3 max-[420px]:flex-col">
          <label className="group relative flex min-h-[46px] min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#e4eaf2] p-4 text-[13px] text-[#142b49] focus-within:outline-2 focus-within:outline-[#142b49] focus-within:outline-offset-2 has-[:checked]:border-[#246bfd] has-[:checked]:bg-[#edf4ff] has-[:checked]:text-[#246bfd]">
            <input
              className="absolute h-px w-px opacity-0"
              type="radio"
              value="customer"
              {...register("role")}
            />
            <Image src="/auth/login/user.svg" alt="" width={20} height={20} />
            <span>Customer</span>
            <Image
              className="invisible ml-auto group-has-[:checked]:visible"
              src="/auth/login/check.svg"
              alt=""
              width={17}
              height={17}
            />
          </label>
          <label className="group relative flex min-h-[46px] min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#e4eaf2] p-4 text-[13px] text-[#142b49] focus-within:outline-2 focus-within:outline-[#142b49] focus-within:outline-offset-2 has-[:checked]:border-[#246bfd] has-[:checked]:bg-[#edf4ff] has-[:checked]:text-[#246bfd]">
            <input
              className="absolute h-px w-px opacity-0"
              type="radio"
              value="technician"
              {...register("role")}
            />
            <Image src="/auth/login/wrench.svg" alt="" width={20} height={20} />
            <span>Technician</span>
            <span
              className="invisible ml-auto group-has-[:checked]:visible"
              aria-hidden="true"
            >
              ✓
            </span>
          </label>
        </div>
      </fieldset>

      <div>
        <label
          className="mb-2 block text-[13px] font-semibold text-[#65758b]"
          htmlFor="login-email"
        >
          Email address
        </label>
        <div className={inputBoxClass}>
          <Image src="/auth/login/mail.svg" alt="" width={18} height={18} />
          <input
            id="login-email"
            className={inputClass}
            type="email"
            placeholder="aashish.shrestha@gmail.com"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p id="login-email-error" className={errorClass} role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <label
            className="text-[13px] font-semibold text-[#65758b]"
            htmlFor="login-password"
          >
            Password
          </label>
          <span className="text-xs text-[#246bfd]">Forgot password?</span>
        </div>
        <div className={inputBoxClass}>
          <Image src="/auth/login/lock.svg" alt="" width={18} height={18} />
          <input
            id="login-password"
            className={inputClass}
            type="password"
            placeholder="••••••••••••"
            autoComplete="current-password"
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            {...register("password")}
          />
        </div>
        {errors.password && (
          <p id="login-password-error" className={errorClass} role="alert">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="flex justify-between text-xs text-[#65758b]">
        <label className="flex items-center gap-1">
          <input type="checkbox" {...register("remember")} />
          Remember me
        </label>
      </div>

      <button
        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-transparent bg-[#246bfd] text-[13px] font-semibold text-white"
        type="submit"
      >
        <Image src="/auth/login/arrow.svg" alt="" width={18} height={18} />
        Sign in as {role}
      </button>

      <p className="m-0 text-center text-xs text-[#65758b]">or continue with</p>
      <button
        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#e4eaf2] bg-white text-[13px] font-semibold text-[#246bfd]"
        type="button"
      >
        Continue with Google
      </button>

      <p className="m-0 text-center text-xs text-[#65758b]">
        New here?{" "}
        <Link
          className="text-inherit no-underline hover:underline"
          href="/register"
        >
          Create an account
        </Link>
      </p>

      <div className="flex items-start gap-3 rounded-[10px] bg-[#edf4ff] p-4">
        <Image src="/auth/login/info.svg" alt="" width={20} height={20} />
        <div>
          <strong className="text-[13px] text-[#246bfd]">
            Your account, protected
          </strong>
          <p className="mt-[3px] mb-0 text-xs leading-[1.5] text-[#65758b]">
            Your contact details are only shared after you confirm a booking.
          </p>
        </div>
      </div>

      <p className="m-0 text-center text-[11px] text-[#65758b]">
        By continuing, you agree to our Terms &amp; Privacy Policy.
      </p>
    </form>
  );
}
