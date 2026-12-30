"use client";

import "reflect-metadata";
import Image from "next/image";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { RegisterDto } from "@/lib/dto/register.dto";
import { PasswordStrength } from "@/components/auth/PasswordStrength";

const resolver = classValidatorResolver(RegisterDto);
const inputBoxClass =
  "flex min-h-[46px] items-center gap-2.5 rounded-lg border border-[#e4eaf2] bg-white px-3 focus-within:border-[#246bfd] focus-within:outline-2 focus-within:outline-[#edf4ff]";
const inputClass =
  "w-full min-w-0 bg-transparent p-0 text-[13px] text-[#142b49] outline-none placeholder:text-[#65758b]";
const errorClass =
  "mt-1.5 block rounded-md bg-[#fef3f2] px-2.5 py-2 text-xs leading-[1.4] text-[#b42318]";
const roleClass =
  "group flex min-h-[52px] flex-1 cursor-pointer items-center gap-3 rounded-[10px] border border-[#e4eaf2] px-4 text-[13px] text-[#142b49] focus-within:outline-2 focus-within:outline-[#246bfd] has-[:checked]:border-[#246bfd] has-[:checked]:bg-[#246bfd] has-[:checked]:font-semibold has-[:checked]:text-white";

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver,
    mode: "onTouched",
    defaultValues: new RegisterDto(),
  });
  const role = useWatch({ control, name: "role" });
  const password = useWatch({ control, name: "password" }) ?? "";

  return (
    <form
      className="flex flex-col gap-[18px]"
      noValidate
      onSubmit={handleSubmit(() => window.alert("Ready to send to backend"))}
    >
      <fieldset className="flex min-w-0 gap-3 border-0 p-0">
        <legend className="sr-only">Choose an account type</legend>
        <label className={roleClass}>
          <input
            className="sr-only"
            type="radio"
            value="customer"
            {...register("role")}
          />
          <Image
            className="group-has-[:checked]:brightness-0 group-has-[:checked]:invert"
            src="/auth/login/user.svg"
            alt=""
            width={20}
            height={20}
          />
          <span>Customer</span>
          {role === "customer" && (
            <span className="ml-auto text-base leading-none" aria-hidden="true">
              ✓
            </span>
          )}
        </label>
        <label className={roleClass}>
          <input
            className="sr-only"
            type="radio"
            value="technician"
            {...register("role")}
          />
          <Image
            className="group-has-[:checked]:brightness-0 group-has-[:checked]:invert"
            src="/auth/login/wrench.svg"
            alt=""
            width={20}
            height={20}
          />
          <span>Technician</span>
          {role === "technician" && (
            <span className="ml-auto text-base leading-none" aria-hidden="true">
              ✓
            </span>
          )}
        </label>
      </fieldset>

      <div>
        <label
          className="mb-2 block text-[13px] font-semibold text-[#65758b]"
          htmlFor="register-name"
        >
          Full name
        </label>
        <div className={inputBoxClass}>
          <Image
            src="/auth/register/user-round.svg"
            alt=""
            width={18}
            height={18}
          />
          <input
            id="register-name"
            className={inputClass}
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "register-name-error" : undefined}
            {...register("name")}
          />
        </div>
        {errors.name && (
          <p id="register-name-error" className={errorClass} role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label
          className="mb-2 block text-[13px] font-semibold text-[#65758b]"
          htmlFor="register-email"
        >
          Email address
        </label>
        <div className={inputBoxClass}>
          <Image src="/auth/register/mail.svg" alt="" width={18} height={18} />
          <input
            id="register-email"
            className={inputClass}
            type="email"
            placeholder="Your email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "register-email-error" : undefined}
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p id="register-email-error" className={errorClass} role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 max-[480px]:grid-cols-1 max-[480px]:gap-[18px]">
        <div>
          <label
            className="mb-2 block text-[13px] font-semibold text-[#65758b]"
            htmlFor="register-phone"
          >
            Phone number
          </label>
          <div className={inputBoxClass}>
            <input
              id="register-phone"
              className={inputClass}
              type="tel"
              placeholder="Your phone number"
              autoComplete="tel"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "register-phone-error" : undefined
              }
              {...register("phone")}
            />
          </div>
          {errors.phone && (
            <p id="register-phone-error" className={errorClass} role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            className="mb-2 block text-[13px] font-semibold text-[#65758b]"
            htmlFor="register-city"
          >
            City
          </label>
          <div className={inputBoxClass}>
            <Image
              src="/auth/register/map-pin.svg"
              alt=""
              width={18}
              height={18}
            />
            <input
              id="register-city"
              className={inputClass}
              type="text"
              placeholder="Your city"
              autoComplete="address-level2"
              required
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "register-city-error" : undefined}
              {...register("city")}
            />
          </div>
          {errors.city && (
            <p id="register-city-error" className={errorClass} role="alert">
              {errors.city.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          className="mb-2 block text-[13px] font-semibold text-[#65758b]"
          htmlFor="register-password"
        >
          Create password
        </label>
        <div className={inputBoxClass}>
          <Image src="/auth/register/lock.svg" alt="" width={18} height={18} />
          <input
            id="register-password"
            className={inputClass}
            type="password"
            placeholder="Create a password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "register-password-error" : undefined
            }
            {...register("password")}
          />
        </div>
        {errors.password ? (
          <p id="register-password-error" className={errorClass} role="alert">
            {errors.password.message}
          </p>
        ) : (
          <>
            <span className="mt-[7px] block text-[11px] text-[#65758b]">
              At least 8 characters, with a number and a symbol.
            </span>
            <PasswordStrength password={password} />
          </>
        )}
      </div>

      <div>
        <label
          className="mb-2 block text-[13px] font-semibold text-[#65758b]"
          htmlFor="register-confirm-password"
        >
          Confirm password
        </label>
        <div className={inputBoxClass}>
          <Image src="/auth/register/lock.svg" alt="" width={18} height={18} />
          <input
            id="register-confirm-password"
            className={inputClass}
            type="password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "register-confirm-password-error"
                : undefined
            }
            {...register("confirmPassword")}
          />
        </div>
        {errors.confirmPassword && (
          <p
            id="register-confirm-password-error"
            className={errorClass}
            role="alert"
          >
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-1.5 text-xs text-[#65758b]">
          <input
            type="checkbox"
            required
            aria-invalid={Boolean(errors.terms)}
            aria-describedby={errors.terms ? "register-terms-error" : undefined}
            {...register("terms")}
          />
          I agree to the Terms of Service and Privacy Policy.
        </label>
        {errors.terms && (
          <p id="register-terms-error" className={errorClass} role="alert">
            {errors.terms.message}
          </p>
        )}
      </div>

      <button
        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border-0 bg-[#246bfd] text-[13px] font-semibold text-white"
        type="submit"
      >
        <Image src="/auth/register/arrow.svg" alt="" width={18} height={18} />
        Create {role} account
      </button>

      <div className="flex items-start gap-3 rounded-[10px] bg-[#edf4ff] p-4">
        <Image src="/auth/register/info.svg" alt="" width={20} height={20} />
        <div>
          <strong className="text-[13px] text-[#246bfd]">
            Next, verify your phone
          </strong>
          <p className="mt-[3px] mb-0 text-xs leading-[1.5] text-[#65758b]">
            We’ll send a one-time code to keep your account secure.
          </p>
        </div>
      </div>

      <p className="m-0 text-[11px] leading-[1.5] text-[#65758b]">
        Technicians complete identity and skill verification before receiving
        requests.
      </p>
    </form>
  );
}
