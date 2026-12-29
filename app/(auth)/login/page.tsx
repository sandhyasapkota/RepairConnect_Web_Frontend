import Image from "next/image";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-white font-sans text-[#142b49] max-[760px]:flex-col">
      <section className="flex min-h-screen basis-[42.36%] flex-col gap-[34px] bg-[#102542] p-14 text-white max-[1050px]:basis-[40%] max-[1050px]:px-7 max-[1050px]:py-9 max-[760px]:min-h-0 max-[760px]:px-6 max-[760px]:py-8">
        <div className="flex items-center gap-[9px] text-[21px] font-bold">
          <Image src="/auth/login/brand.svg" alt="" width={36} height={36} />
          <span>RepairConnect</span>
        </div>

        <span className="self-start rounded-md bg-[#edf4ff] px-[9px] py-1 text-[11px] font-semibold text-[#246bfd]">
          WELCOME TO YOUR LOCAL REPAIR NETWORK
        </span>
        <h1 className="m-0 max-w-[460px] text-[46px] leading-[1.5] font-bold max-[1050px]:text-[38px] max-[760px]:max-w-[600px] max-[760px]:text-4xl">
          Back to the things that matter.
        </h1>
        <p className="m-0 text-base leading-normal text-[#aabcd2]">
          Trusted hands. Local expertise. A better way to repair in Nepal.
        </p>

        <Image
          className="h-[350px] w-full rounded-3xl object-cover max-[760px]:h-[220px]"
          src="/auth/login/workshop.png"
          alt="A customer and technician meeting at a local repair shop"
          width={500}
          height={350}
          priority
        />

        <div className="flex flex-wrap gap-6 text-xs text-[#aabcd2] max-[420px]:gap-3">
          <span>✓ Verified experts</span>
          <span>✓ Fair pricing</span>
          <span>✓ Local support</span>
        </div>
        <p className="m-0 text-[11px] text-[#aabcd2]">
          MADE FOR NEPAL · BUILT ON TRUST
        </p>
      </section>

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
