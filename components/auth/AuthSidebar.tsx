import Image from "next/image";
import Link from "next/link";

type AuthSidebarProps = {
  variant?: "login" | "register";
};

export function AuthSidebar({ variant = "login" }: AuthSidebarProps) {
  const isRegister = variant === "register";
  const brandContent = (
    <>
      <Image
        src={isRegister ? "/auth/register/brand.svg" : "/auth/login/brand.svg"}
        alt=""
        width={36}
        height={36}
      />
      <span>RepairConnect</span>
    </>
  );

  return (
    <section className="flex min-h-screen basis-[42.36%] flex-col gap-[34px] bg-[#102542] p-14 text-white max-[1050px]:basis-[40%] max-[1050px]:px-7 max-[1050px]:py-9 max-[760px]:min-h-0 max-[760px]:px-6 max-[760px]:py-8">
      {isRegister ? (
        <Link
          className="flex items-center gap-[9px] text-[21px] font-bold text-white no-underline"
          href="/login"
        >
          {brandContent}
        </Link>
      ) : (
        <div className="flex items-center gap-[9px] text-[21px] font-bold">
          {brandContent}
        </div>
      )}

      {isRegister ? (
        <div className="flex flex-col gap-[26px]">
          <div className="flex flex-col gap-4">
            <span className="self-start rounded-md bg-[#edf4ff] px-[9px] py-1 text-[11px] font-semibold text-[#246bfd]">
              YOUR NEIGHBORHOOD, CONNECTED
            </span>
            <h1 className="m-0 text-[44px] leading-[1.5] font-bold max-[1050px]:text-[38px] max-[760px]:text-4xl">
              Welcome to better repairs.
            </h1>
            <p className="m-0 text-base leading-normal text-[#aabcd2]">
              Join Nepal’s trusted repair community. Find reliable help or put
              your skills to work.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <Image
                className="shrink-0 brightness-0 invert"
                src="/auth/register/user.svg"
                alt=""
                width={24}
                height={24}
              />
              <div>
                <h2 className="m-0 mb-1.5 text-base font-semibold">
                  For customers
                </h2>
                <p className="m-0 text-sm leading-normal text-[#aabcd2]">
                  Find verified experts and manage every repair in one place.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Image
                className="shrink-0 brightness-0 invert"
                src="/auth/register/wrench.svg"
                alt=""
                width={24}
                height={24}
              />
              <div>
                <h2 className="m-0 mb-1.5 text-base font-semibold">
                  For technicians
                </h2>
                <p className="m-0 text-sm leading-normal text-[#aabcd2]">
                  Meet nearby customers, send quotations, and grow your
                  reputation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Image
                className="shrink-0 brightness-0 invert"
                src="/auth/register/shield.svg"
                alt=""
                width={24}
                height={24}
              />
              <div>
                <h2 className="m-0 mb-1.5 text-base font-semibold">
                  Trust comes first
                </h2>
                <p className="m-0 text-sm leading-normal text-[#aabcd2]">
                  Real identities, transparent pricing, and support that’s
                  local.
                </p>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-[#aabcd2]/30" />
          <p className="m-0 text-[13px] text-[#aabcd2]">
            Find. Repair. Connect.
          </p>
        </div>
      ) : (
        <>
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
        </>
      )}
    </section>
  );
}
