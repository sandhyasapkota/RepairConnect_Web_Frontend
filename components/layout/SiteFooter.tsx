import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#102542] text-white">
      <div className="mx-auto max-w-[1248px] px-6 pb-8 pt-12 lg:px-0">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="max-w-[300px]">
            <Link
              href="/"
              className="mb-4 flex items-center gap-2.5 text-[18px] font-bold text-white no-underline"
            >
              <Image src="/auth/login/brand.svg" alt="" width={36} height={36} />
              RepairConnect
            </Link>
            <p className="mb-2 text-xs text-[#aabcd2]">
              Find. Repair. Connect.
            </p>
            <p className="m-0 text-xs leading-5 text-[#aabcd2]">
              Trusted hands. Local expertise. A better way to repair in Nepal.
            </p>
          </div>

          <FooterColumn
            title="Explore"
            links={[
              { label: "Find technicians", href: "/#technicians" },
              { label: "Repair categories", href: "/#categories" },
              { label: "How it works", href: "/#how-it-works" },
            ]}
          />
          <FooterColumn
            title="Our community"
            links={[
              { label: "Become a technician", href: "/register" },
              { label: "About RepairConnect", href: "/#promise" },
              { label: "Customer stories", href: "/#reviews" },
            ]}
          />
          <FooterColumn
            title="Here to help"
            links={[
              { label: "Help center", href: "/#questions" },
              { label: "Safety & trust", href: "/#promise" },
              {
                label: "support@repairconnect.np",
                href: "mailto:support@repairconnect.np",
              },
            ]}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] text-[#aabcd2] sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© 2026 RepairConnect Nepal. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/#questions">Privacy policy</Link>
            <Link href="/#questions">Terms of service</Link>
            <span>Made for Nepal 🇳🇵</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="mb-3 text-xs font-semibold">{title}</h2>
      <ul className="m-0 list-none space-y-2.5 p-0 text-[11px] text-[#aabcd2]">
        {links.map((link) => (
          <li key={link.label}>
            <Link className="hover:text-white" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
