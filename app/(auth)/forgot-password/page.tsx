import Image from "next/image";
import Link from "next/link";
import { AuthSidebar } from "@/components/auth/AuthSidebar";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen bg-white font-sans text-[#142b49] max-[760px]:flex-col">
      <AuthSidebar />

      <section className="flex min-w-0 flex-1 flex-col gap-10 px-[clamp(24px,7.65vw,110px)] py-14 max-[1050px]:px-8 max-[1050px]:py-9 max-[760px]:px-6 max-[760px]:py-8">
        <Link
          className="self-start text-[13px] font-semibold text-[#246bfd]"
          href="/login"
        >
          ← Back to sign in
        </Link>

        <div className="m-auto flex w-full max-w-[480px] flex-col gap-3">
          <div className="flex size-[52px] items-center justify-center rounded-xl bg-[#edf4ff]">
            <Image src="/mail-blue.svg" alt="" width={24} height={24} />
          </div>
          <span className="mt-3 text-xs font-bold text-[#246bfd]">
            ACCOUNT RECOVERY
          </span>
          <h2 className="text-[34px] leading-[1.3] font-bold">
            Forgot your password?
          </h2>
          <p className="mb-4 text-sm leading-[1.5] text-[#65758b]">
            Enter the email address you use for RepairConnect. If it matches an
            account, we’ll send you a link to reset your password.
          </p>
          <ForgotPasswordForm />
        </div>

        <p className="text-center text-[13px] text-[#65758b]">
          Can’t access your email?{" "}
          <span className="font-semibold text-[#246bfd]">Contact support</span>
        </p>
      </section>
    </main>
  );
}
