"use client";

import "reflect-metadata";
import Image from "next/image";
import Link from "next/link";
import { validateSync } from "class-validator";
import { useState, type FormEvent } from "react";
import { LoginDto } from "@/lib/dto/login.dto";

const labelClass = "mb-2 block text-[13px] font-semibold text-[#142b49]";
const inputBoxClass =
  "flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#e4eaf2] bg-white px-3 focus-within:border-[#246bfd]";
const inputClass = "w-full min-w-0 bg-transparent text-[13px] outline-none";
const errorClass = "mt-1.5 block text-xs text-[#b42318]";
const roleClass =
  "group flex min-h-[52px] flex-1 cursor-pointer items-center gap-3 rounded-[10px] border border-[#e4eaf2] px-4 text-[13px] text-[#142b49] focus-within:outline-2 focus-within:outline-[#246bfd] has-[:checked]:border-[#246bfd] has-[:checked]:bg-[#246bfd] has-[:checked]:font-semibold has-[:checked]:text-white";

const roles = [
  { value: "customer", label: "Customer", icon: "/auth/login/user.svg" },
  { value: "technician", label: "Technician", icon: "/auth/login/wrench.svg" },
];

export function LoginForm() {
  const [role, setRole] = useState<LoginDto["role"]>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onLogin(event: FormEvent) {
    event.preventDefault(); // stop the page from reloading

    const data = Object.assign(new LoginDto(), {
      role,
      email,
      password,
      remember,
    });

    const newErrors: Record<string, string> = {};
    for (const error of validateSync(data)) {
      newErrors[error.property] = Object.values(error.constraints ?? {})[0];
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      window.alert("Ready to send to backend");
    }
  }

  return (
    <form noValidate className="flex flex-col gap-6" onSubmit={onLogin}>
      <fieldset>
        <legend className={labelClass}>I’m signing in as a</legend>
        <div className="flex gap-3 max-[420px]:flex-col">
          {roles.map((item) => (
            <label key={item.value} className={roleClass}>
              <input
                className="sr-only"
                type="radio"
                name="role"
                checked={role === item.value}
                onChange={() => setRole(item.value as LoginDto["role"])}
              />
              <Image
                className="group-has-[:checked]:brightness-0 group-has-[:checked]:invert"
                src={item.icon}
                alt=""
                width={20}
                height={20}
              />
              <span>{item.label}</span>
              {role === item.value && (
                <span
                  className="ml-auto text-base leading-none"
                  aria-hidden="true"
                >
                  ✓
                </span>
              )}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="email">
          Email address
        </label>
        <div className={inputBoxClass}>
          <Image src="/auth/login/mail.svg" alt="" width={18} height={18} />
          <input
            id="email"
            className={inputClass}
            type="email"
            placeholder="Your email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {errors.email && (
          <p className={errorClass} role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="password">
          Password
        </label>
        <div className={inputBoxClass}>
          <Image src="/auth/login/lock.svg" alt="" width={18} height={18} />
          <input
            id="password"
            className={inputClass}
            type="password"
            placeholder="Your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {errors.password && (
          <p className={errorClass} role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <div className="flex justify-between text-xs text-[#65758b]">
        <label className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember me
        </label>
        <Link
          className="text-[#246bfd] hover:underline"
          href="/forgot-password"
        >
          Forgot password?
        </Link>
      </div>

      <button
        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#246bfd] text-[13px] font-semibold text-white"
        type="submit"
      >
        <Image src="/auth/login/arrow.svg" alt="" width={18} height={18} />
        Sign in as {role}
      </button>

      <p className="text-center text-xs text-[#65758b]">or continue with</p>
      <button
        className="min-h-[46px] cursor-pointer rounded-[10px] border border-[#e4eaf2] text-[13px] font-semibold text-[#246bfd]"
        type="button"
      >
        Continue with Google
      </button>

      <p className="text-center text-xs text-[#65758b]">
        New here?{" "}
        <Link className="hover:underline" href="/register">
          Create an account
        </Link>
      </p>

      <div className="flex items-start gap-3 rounded-[10px] bg-[#edf4ff] p-4">
        <Image src="/auth/login/info.svg" alt="" width={20} height={20} />
        <div>
          <strong className="text-[13px] text-[#246bfd]">
            Your account, protected
          </strong>
          <p className="mt-[3px] text-xs text-[#65758b]">
            Your contact details are only shared after you confirm a booking.
          </p>
        </div>
      </div>

      <p className="text-center text-[11px] text-[#65758b]">
        By continuing, you agree to our Terms &amp; Privacy Policy.
      </p>
    </form>
  );
}
