import { AuthSidebar } from "@/components/auth/AuthSidebar";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-white font-sans text-[#142b49] max-[760px]:flex-col">
      <AuthSidebar />

      <section className="flex min-w-0 flex-1 flex-col gap-6 px-[clamp(24px,7.65vw,110px)] py-14 max-[1050px]:px-8 max-[1050px]:py-9 max-[760px]:px-6 max-[760px]:py-8">
        <span className="self-end text-xs text-[#246bfd]">Need help?</span>

        <div className="mx-auto w-full">
          <div className="mb-5 flex flex-col gap-2.5">
            <span className="text-xs font-bold text-[#246bfd]">
              FIND. REPAIR. CONNECT.
            </span>
            <h2 className="m-0 text-[34px] leading-[1.3] font-bold">
              Let’s get you connected.
            </h2>
            <p className="m-0 text-sm text-[#65758b]">
              Sign in to manage your repairs or grow your business.
            </p>
          </div>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
