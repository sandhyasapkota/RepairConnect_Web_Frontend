import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1296px] items-center justify-between px-6 md:h-[88px] lg:px-0">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[18px] font-bold text-[#102542] no-underline"
          aria-label="RepairConnect home"
        >
          <Image
            src="/auth/login/brand.svg"
            alt=""
            width={36}
            height={36}
            priority
          />
          <span>RepairConnect</span>
        </Link>

        <nav
          className="hidden items-center gap-8 text-[13px] md:flex"
          aria-label="Main navigation"
        >
          <Link className="font-semibold text-[#142b49]" href="/#technicians">
            Find technicians
          </Link>
          <Link
            className="text-[#65758b] hover:text-[#246bfd]"
            href="/#how-it-works"
          >
            How it works
          </Link>
          <Link
            className="text-[#65758b] hover:text-[#246bfd]"
            href="/register"
          >
            Become a technician
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            className="rounded-[10px] px-3 py-3 text-[13px] font-medium text-[#246bfd] hover:bg-[#edf4ff]"
            href="/login"
          >
            Log in
          </Link>
          <Link
            className="rounded-[10px] bg-[#246bfd] px-4 py-3 text-[13px] font-semibold text-white transition hover:bg-[#1458e8]"
            href="/register"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
