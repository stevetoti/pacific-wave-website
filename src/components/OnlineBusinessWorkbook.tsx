import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";

type Placement = "home" | "training-center" | "vanuatu-training";

export default function OnlineBusinessWorkbook({ placement }: { placement: Placement }) {
  const signup = new URL("https://www.buildprofitai.com/start");
  signup.search = new URLSearchParams({
    utm_source: "pacificwavedigital.com",
    utm_medium: "website",
    utm_campaign: "online-business-sop",
    utm_content: placement,
  }).toString();

  return (
    <section aria-labelledby="online-business-workbook" className="relative overflow-hidden rounded-2xl border border-[#e4b95f]/30 bg-[#101e31] text-white sm:rounded-3xl">
      <div className="grid items-center gap-6 bg-[radial-gradient(ellipse_at_top_right,#344454,transparent_55%)] p-5 sm:grid-cols-[1fr_7rem] sm:p-8 lg:grid-cols-[1fr_9rem] lg:gap-10">
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#ffd68a]">
            <BookOpen aria-hidden="true" size={17} /> Free 30-day workbook
          </p>
          <h2 id="online-business-workbook" className="text-2xl font-bold leading-tight sm:text-3xl">
            Start and Grow an Online Business
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#dce5f1] sm:text-base">
            Choose a digital agency, online store, or service business. Use the worksheets to test your first offer and plan your first 30 days.
          </p>
          <a href={signup.href} className="mt-5 inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-lg bg-[#f5be48] px-4 py-3 text-center text-sm font-bold !text-[#132033] transition-colors hover:bg-[#ffd681] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8d184] sm:text-base">
            Get the free workbook <ArrowUpRight aria-hidden="true" size={17} className="shrink-0" />
          </a>
          <p className="mt-3 text-sm text-[#dce5f1]">Sign up at BuildProfitAI for the PDF and Toti’s welcome video.</p>
        </div>
        <Image
          src="/images/online-business-workbook.webp"
          alt="Start and Grow an Online Business workbook by Steve and Toti"
          width={1025}
          height={1450}
          sizes="(min-width: 1024px) 144px, 112px"
          className="hidden h-auto w-full rounded-sm border border-[#e4b95f]/30 shadow-lg sm:block"
        />
      </div>
    </section>
  );
}
