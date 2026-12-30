import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { RepairCategoryBrowser } from "@/components/landing/RepairCategoryBrowser";
import { RepairCategoryGrid } from "@/components/landing/RepairCategoryGrid";
import {
  RepairSearchForm,
  RepairSearchFormFallback,
} from "@/components/landing/RepairSearchForm";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  questions,
  repairSteps,
  technicians,
  testimonials,
  trustHighlights,
} from "@/lib/data/landing-page-data";
import { repairCategories } from "@/lib/data/repair-categories";

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#246bfd]">
        {eyebrow}
      </p>
      <h2 className="m-0 text-[clamp(24px,3vw,32px)] leading-tight font-bold tracking-[-0.03em] text-[#142b49]">
        {title}
      </h2>
      {description && (
        <p className="mb-0 mt-3 max-w-2xl text-sm leading-6 text-[#65758b]">
          {description}
        </p>
      )}
    </div>
  );
}

export function LandingPage() {
  return (
    <main className="font-sans text-[#142b49]">
      <SiteHeader />

      <section className="bg-[#f5f7fb]">
        <div className="mx-auto grid max-w-[1248px] items-center gap-10 px-6 py-12 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[60px] lg:px-0 lg:py-16">
          <div>
            <span className="inline-flex rounded-md bg-[#edf4ff] px-2.5 py-1 text-[10px] font-semibold text-[#246bfd]">
              MADE FOR NEPAL · BUILT ON TRUST
            </span>
            <h1 className="mb-0 mt-5 max-w-[640px] text-[clamp(36px,5vw,54px)] leading-[1.2] font-normal tracking-[-0.035em] text-[#142b49]">
              Good repairs start with trusted people.
            </h1>
            <p className="mb-0 mt-4 max-w-[570px] text-sm leading-6 text-[#65758b]">
              From a cracked screen to a quiet fridge. Find verified experts
              near you, agree on a fair price, and follow every step.
            </p>

            <Suspense fallback={<RepairSearchFormFallback />}>
              <RepairSearchForm />
            </Suspense>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
              <span className="text-[#65758b]">Popular:</span>
              {["Laptop", "Phone", "Home appliances"].map((term) => (
                <Link
                  key={term}
                  className="text-[#246bfd] hover:underline"
                  href={`/?repair=${encodeURIComponent(term)}#categories`}
                >
                  {term}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div
                className="flex -space-x-2"
                aria-label="Happy local customers"
              >
                {["AS", "PM", "SK"].map((initials, index) => (
                  <span
                    key={initials}
                    className={`grid h-8 w-8 place-items-center rounded-full border-2 border-[#f5f7fb] text-[9px] font-bold ${
                      index === 2
                        ? "bg-[#102542] text-white"
                        : "bg-[#e8f0ff] text-[#246bfd]"
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div>
                <p className="m-0 text-xs font-medium text-[#142b49]">
                  4.9/5 from local customers
                </p>
                <p className="mb-0 mt-1 text-[10px] text-[#65758b]">
                  10,000+ repairs. Countless better days.
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px]">
            <Image
              src="/landing/repair-expert.jpeg"
              alt="A local technician carefully repairing a laptop"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="aspect-[546/490] w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-[14px] bg-white p-3.5 shadow-[0_16px_40px_#10254214] sm:bottom-6 sm:left-6 sm:p-[17px]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf7f0]">
                <Image
                  src="/landing/icons/shield-check.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </span>
              <span>
                <span className="block text-xs font-medium text-[#142b49]">
                  Local expertise. Verified.
                </span>
                <span className="mt-1 block text-[10px] text-[#65758b]">
                  Skilled hands you can count on.
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-[#e4eaf2] bg-white">
        <ul className="mx-auto grid max-w-[1248px] grid-cols-2 gap-4 px-6 py-5 text-[11px] font-medium text-[#142b49] sm:grid-cols-4 lg:px-0">
          {trustHighlights.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <Image src={item.icon} alt="" width={20} height={20} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <Suspense
        fallback={<RepairCategoryGrid categories={repairCategories} />}
      >
        <RepairCategoryBrowser />
      </Suspense>

      <section id="how-it-works" className="scroll-mt-6 bg-[#f5f7fb] py-16 md:py-20">
        <div className="mx-auto max-w-[1248px] px-6 lg:px-0">
          <SectionHeading
            eyebrow="LESS HASSLE. MORE LIFE."
            title="From broken to better in three steps."
            description="You stay in control, from the first quote to the final check."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {repairSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-[16px] bg-white p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#246bfd]">
                    {step.number}
                  </span>
                  <Image src={step.icon} alt="" width={24} height={24} />
                </div>
                <h3 className="mb-2 text-base font-medium text-[#142b49]">
                  {step.title}
                </h3>
                <p className="m-0 text-xs leading-5 text-[#65758b]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="promise" className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-[1248px] gap-10 px-6 md:grid-cols-2 md:items-center lg:px-0">
          <div className="flex min-h-[300px] flex-col justify-center rounded-[24px] bg-[#102542] p-8 text-white sm:p-10">
            <span className="mb-5 self-start rounded bg-[#edf4ff] px-2 py-1 text-[9px] font-semibold text-[#246bfd]">
              THE REPAIRCONNECT PROMISE
            </span>
            <h2 className="mb-0 max-w-[420px] text-3xl leading-tight font-bold">
              Your things matter. So does your trust.
            </h2>
            <p className="mb-6 mt-4 max-w-[410px] text-xs leading-5 text-[#aabcd2]">
              A better repair experience, built around people, transparency,
              and local expertise.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="m-0 text-[28px] font-bold">10k+</p>
                <p className="mb-0 mt-1 text-[10px] text-[#aabcd2]">
                  Repairs completed
                </p>
              </div>
              <div>
                <p className="m-0 text-[28px] font-bold text-[#4ed1e5]">
                  350+
                </p>
                <p className="mb-0 mt-1 text-[10px] text-[#aabcd2]">
                  Verified experts
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="PEACE OF MIND, INCLUDED"
              title="Repair with confidence."
              description="We make the important details easy to see."
            />
            <ul className="m-0 space-y-5 p-0">
              {[
                {
                  title: "Real people. Verified skills.",
                  description:
                    "Identity-checked technicians with reviewed experience.",
                  icon: "/landing/icons/badge-check-alt.svg",
                },
                {
                  title: "A price you agree on first.",
                  description:
                    "See parts, labor, and warranty before you book.",
                  icon: "/landing/icons/receipt-text-alt.svg",
                },
                {
                  title: "We’re right here in Nepal.",
                  description: "Local support when you need a helping hand.",
                  icon: "/landing/icons/headset.svg",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <Image
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span>
                    <span className="block text-xs font-medium text-[#142b49]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[11px] leading-5 text-[#65758b]">
                      {item.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="technicians" className="scroll-mt-6 bg-[#f5f7fb] py-16 md:py-20">
        <div className="mx-auto max-w-[1248px] px-6 lg:px-0">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="MEET YOUR NEIGHBORHOOD EXPERTS"
              title="Skilled hands. Familiar faces."
              description="Top-rated technicians around Kathmandu Valley."
            />
            <Link
              className="mb-8 rounded-lg border border-[#e4eaf2] bg-white px-4 py-3 text-[11px] font-medium text-[#246bfd] hover:border-[#246bfd]"
              href="/login"
            >
              Browse all experts
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {technicians.map((technician) => (
              <article
                key={technician.name}
                className="rounded-xl border border-[#e4eaf2] bg-white p-5 shadow-[0_4px_14px_#10254205]"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#edf4ff] text-xs font-semibold text-[#246bfd]">
                    {technician.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1 text-sm font-medium text-[#142b49]">
                      {technician.name}
                    </h3>
                    <p className="m-0 text-[10px] text-[#65758b]">
                      {technician.specialty}
                    </p>
                  </div>
                  <Image
                    src="/landing/icons/badge-check.svg"
                    alt="Verified technician"
                    width={20}
                    height={20}
                  />
                </div>
                <p className="mb-0 mt-4 text-[11px] text-[#65758b]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#a86508]">
                    <Image
                      src="/landing/icons/star.svg"
                      alt=""
                      width={12}
                      height={12}
                    />
                    {technician.rating}
                  </span>{" "}
                  ({technician.reviews}) · {technician.repairs}
                </p>
                <p className="mb-0 mt-3 text-[10px] text-[#65758b]">
                  {technician.area} · Within 5 km
                </p>
                <span className="mt-4 inline-flex rounded bg-[#eaf7f0] px-2 py-1 text-[9px] font-medium text-[#14804a]">
                  {technician.availability}
                </span>
                <div className="mt-4 flex items-end justify-between border-t border-[#e4eaf2] pt-4">
                  <span>
                    <span className="block text-[9px] text-[#65758b]">
                      Inspection from
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-[#142b49]">
                      {technician.price}
                    </span>
                  </span>
                  <Link
                    className="rounded-lg border border-[#e4eaf2] px-3 py-2 text-[10px] font-medium text-[#246bfd] hover:border-[#246bfd]"
                    href="/login"
                  >
                    View profile
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-6 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1248px] px-6 lg:px-0">
          <SectionHeading
            eyebrow="GOOD REPAIRS. HAPPY PEOPLE."
            title="A little relief, in their own words."
            description="Real experiences from your community."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="rounded-xl border border-[#e4eaf2] bg-white p-5 shadow-[0_4px_14px_#10254205]"
              >
                <span
                  role="img"
                  className="inline-flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Image
                      key={index}
                      src="/landing/icons/star.svg"
                      alt=""
                      width={14}
                      height={14}
                    />
                  ))}
                </span>
                <p className="mb-5 mt-3 text-xs leading-5 text-[#142b49]">
                  “{testimonial.quote}”
                </p>
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#edf4ff] text-[9px] font-semibold text-[#246bfd]">
                    {testimonial.initials}
                  </span>
                  <span>
                    <span className="block text-[10px] font-medium text-[#142b49]">
                      {testimonial.name}
                    </span>
                    <span className="mt-0.5 block text-[9px] text-[#65758b]">
                      {testimonial.area}
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#edf4ff] py-12 md:py-14">
        <div className="mx-auto grid max-w-[1248px] gap-8 px-6 md:grid-cols-2 md:items-center lg:px-0">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase text-[#246bfd]">
              CLOSER THAN YOU THINK
            </p>
            <h2 className="m-0 text-2xl font-bold tracking-[-0.02em] text-[#142b49]">
              Local repairs across the Valley.
            </h2>
            <p className="mb-0 mt-3 text-xs text-[#65758b]">
              Growing neighborhood by neighborhood, with people you can trust.
            </p>
          </div>
          <div className="md:justify-self-end">
            <div className="mb-3 flex gap-5 text-[10px] font-semibold text-[#246bfd]">
              <span>Kathmandu</span>
              <span>Lalitpur</span>
              <span>Bhaktapur</span>
            </div>
            <p className="mb-3 text-[10px] text-[#65758b]">
              New Baneshwor · Patan · Koteshwor · Thamel · Bouddha
            </p>
            <Link
              href="#technicians"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 text-[10px] font-medium text-[#246bfd] shadow-sm"
            >
              <Image
                src="/landing/icons/map-pin.svg"
                alt=""
                width={14}
                height={14}
              />
              Find experts in my area
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-12 md:py-16">
        <div className="mx-auto flex max-w-[1248px] flex-col gap-6 rounded-[24px] bg-[#102542] px-7 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase text-[#4ed1e5]">
              FOR NEPAL’S SKILLED TECHNICIANS
            </p>
            <h2 className="m-0 text-xl font-bold sm:text-2xl">
              You bring the skill. We bring the connection.
            </h2>
            <p className="mb-0 mt-3 text-xs text-[#aabcd2]">
              Build your reputation, find nearby jobs, and grow your business
              on your terms.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#246bfd] px-4 py-3 text-xs font-semibold text-white hover:bg-[#1458e8]"
            >
              <Image
                src="/landing/icons/arrow-up-right.svg"
                alt=""
                width={14}
                height={14}
              />
              Join as a technician
            </Link>
            <p className="mb-0 mt-2 text-[9px] text-[#aabcd2]">
              Free to join · Flexible schedule
            </p>
          </div>
        </div>
      </section>

      <section
        id="questions"
        className="scroll-mt-6 bg-[#f5f7fb] py-16 md:py-20"
      >
        <div className="mx-auto grid max-w-[1248px] gap-10 px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-0">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase text-[#246bfd]">
              A FEW GOOD QUESTIONS
            </p>
            <h2 className="m-0 text-[clamp(26px,3vw,34px)] leading-tight font-bold tracking-[-0.03em] text-[#142b49]">
              A clearer way to repair.
            </h2>
            <p className="mb-0 mt-4 max-w-[320px] text-xs leading-5 text-[#65758b]">
              Still wondering about something? Our local support team can help.
            </p>
            <a
              className="mt-4 inline-block text-xs font-medium text-[#246bfd]"
              href="mailto:support@repairconnect.np"
            >
              Talk to our team →
            </a>
          </div>
          <div>
            {questions.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="group border-b border-[#e4eaf2] py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xs font-medium text-[#142b49] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Image
                    src="/landing/icons/plus.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0 transition group-open:rotate-45"
                  />
                </summary>
                <p className="mb-0 mt-3 max-w-[640px] text-xs leading-5 text-[#65758b]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#edf4ff] px-6 py-14 text-center md:py-16">
        <h2 className="m-0 text-3xl font-bold tracking-[-0.03em] text-[#142b49]">
          Don’t replace it. Reconnect it.
        </h2>
        <p className="mb-5 mt-3 text-xs text-[#65758b]">
          A trusted expert is closer than you think.
        </p>
        <Link
          href="#categories"
          className="inline-flex items-center gap-2 rounded-lg bg-[#246bfd] px-4 py-3 text-xs font-semibold text-white hover:bg-[#1458e8]"
        >
          <Image
            src="/landing/icons/arrow-right.svg"
            alt=""
            width={14}
            height={14}
          />
          Find my repair expert
        </Link>
      </section>

      <SiteFooter />
    </main>
  );
}
