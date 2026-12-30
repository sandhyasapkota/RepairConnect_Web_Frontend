import Link from "next/link";
import { AuthSidebar } from "@/components/auth/AuthSidebar";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen bg-white font-sans text-[#142b49] max-[760px]:flex-col">
      <AuthSidebar variant="register" />

      <section className="flex min-w-0 flex-1 flex-col gap-[22px] px-[clamp(24px,7.65vw,110px)] py-14 max-[1050px]:px-8 max-[1050px]:py-9 max-[760px]:px-6 max-[760px]:py-8">
        <p className="m-0 self-end text-[13px] text-[#65758b] max-[480px]:text-[11px]">
          Already have an account?{" "}
          <Link
            className="ml-1.5 text-[#65758b] no-underline hover:text-[#246bfd] hover:underline max-[480px]:ml-0.5"
            href="/login"
          >
            Sign in
          </Link>
        </p>

        <div className="mx-auto w-full max-w-[620px]">
          <section className="flex flex-col gap-[22px] rounded-[20px] border border-[#e4eaf2] bg-white p-9 max-[1050px]:px-6 max-[1050px]:py-7 max-[480px]:px-[18px] max-[480px]:py-6">
            <h2 className="m-0 text-[27px] leading-[1.5] font-bold">
              Create your account
            </h2>
            <RegisterForm />
          </section>
        </div>
      </section>
    </main>
  );
}
