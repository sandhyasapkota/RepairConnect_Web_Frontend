"use client";

import "reflect-metadata";
import Image from "next/image";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { ForgotPasswordDto } from "@/lib/dto/forgot-password.dto";

const resolver = classValidatorResolver(ForgotPasswordDto);

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ForgotPasswordDto>({
    resolver,
    mode: "onTouched",
    defaultValues: new ForgotPasswordDto(),
  });

  function onSendLink() {
    // Later: call your backend here
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(onSendLink)}
    >
      <div>
        <label className="mb-2 block text-[13px] font-semibold" htmlFor="email">
          Email address
        </label>
        <div className="flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#e4eaf2] px-3 focus-within:border-[#246bfd]">
          <Image src="/auth/login/mail.svg" alt="" width={18} height={18} />
          <input
            id="email"
            className="w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-[#65758b]"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="mt-1.5 text-xs text-[#b42318]" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#246bfd] text-[13px] font-semibold text-white"
        type="submit"
      >
        <Image src="/send.svg" alt="" width={18} height={18} />
        Send reset link
      </button>

      {isSubmitSuccessful && (
        <p className="rounded-md bg-[#edf4ff] p-3 text-xs" role="status">
          Demo only: no email is sent yet. Connect your backend to send the
          reset link.
        </p>
      )}
    </form>
  );
}
