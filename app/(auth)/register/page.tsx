import Image from "next/image";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] font-sans text-[#142b49]">
      <header className="flex min-h-[88px] items-center justify-between bg-white px-[5vw] max-[480px]:min-h-[72px] max-[480px]:px-4">
        <Link
          className="flex items-center gap-[9px] text-[21px] font-bold text-[#102542] no-underline max-[480px]:gap-1.5 max-[480px]:text-[17px]"
          href="/login"
        >
          <Image src="/auth/register/brand.svg" alt="" width={36} height={36} />
          <span>RepairConnect</span>
        </Link>
        <p className="m-0 text-[13px] text-[#65758b] max-[480px]:text-[11px]">
          Already have an account?{" "}
          <Link
            className="ml-1.5 text-[#65758b] no-underline hover:text-[#246bfd] hover:underline max-[480px]:ml-0.5"
            href="/login"
          >
            Sign in
          </Link>
        </p>
      </header>

      <div className="mx-auto grid w-[min(1200px,calc(100%-48px))] grid-cols-[410px_minmax(0,1fr)] items-start gap-[72px] py-14 max-[1050px]:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.2fr)] max-[1050px]:gap-9 max-[1050px]:py-14 max-[760px]:w-[min(560px,calc(100%-32px))] max-[760px]:grid-cols-1 max-[760px]:gap-8 max-[760px]:py-8">
        <section className="flex flex-col gap-[26px] max-[760px]:gap-5">
          <span className="self-start rounded-md bg-[#edf4ff] px-[9px] py-1 text-[11px] font-semibold text-[#246bfd]">
            YOUR NEIGHBORHOOD, CONNECTED
          </span>
          <h1 className="m-0 text-[44px] leading-[1.5] font-bold max-[760px]:text-4xl">
            Welcome to better repairs.
          </h1>
          <p className="mt-[-10px] mb-0 text-base leading-normal text-[#65758b]">
            Join Nepal’s trusted repair community. Find reliable help or put
            your skills to work.
          </p>

          <div className="flex items-start gap-4">
            <Image
              className="shrink-0"
              src="/auth/register/user.svg"
              alt=""
              width={24}
              height={24}
            />
            <div>
              <h2 className="m-0 mb-1.5 text-base font-normal">
                For customers
              </h2>
              <p className="m-0 text-sm leading-normal text-[#65758b]">
                Find verified experts and manage every repair in one place.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Image
              className="shrink-0"
              src="/auth/register/wrench.svg"
              alt=""
              width={24}
              height={24}
            />
            <div>
              <h2 className="m-0 mb-1.5 text-base font-normal">
                For technicians
              </h2>
              <p className="m-0 text-sm leading-normal text-[#65758b]">
                Meet nearby customers, send quotations, and grow your
                reputation.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Image
              className="shrink-0"
              src="/auth/register/shield.svg"
              alt=""
              width={24}
              height={24}
            />
            <div>
              <h2 className="m-0 mb-1.5 text-base font-normal">
                Trust comes first
              </h2>
              <p className="m-0 text-sm leading-normal text-[#65758b]">
                Real identities, transparent pricing, and support that’s local.
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-[#e4eaf2]" />
          <p className="mt-[-8px] mb-0 text-[13px] text-[#65758b]">
            Find. Repair. Connect.
          </p>
        </section>

        <section className="flex flex-col gap-[22px] rounded-[20px] border border-[#e4eaf2] bg-white p-9 max-[1050px]:px-6 max-[1050px]:py-7 max-[480px]:px-[18px] max-[480px]:py-6">
          <h2 className="m-0 text-[27px] leading-[1.5] font-bold">Create your account</h2>
          <RegisterForm />
        </section>
      </div>
    </main>
  );
}
