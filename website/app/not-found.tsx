import Link from "next/link";
import { LineBrandMark } from "@/components/icons/LineSignatureIcons";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-xl flex-col items-start justify-center px-6 py-16">
      <LineBrandMark className="mb-6 h-10 w-10 rounded-xl" />
      <h1 className="font-editorial text-4xl font-normal tracking-[-0.03em] text-(--line-ivory)">
        Page not found
      </h1>
      <p className="mt-3 text-base text-(--line-muted)">
        The requested path is not available on this site.
      </p>
      <Link
        href="/"
        className="btn-tactile mt-7 inline-flex min-h-11 items-center rounded-full bg-[#F7EFF6] px-6 text-sm font-semibold text-[#141019] hover:bg-[#FFD29C]"
      >
        Back to Line
      </Link>
    </main>
  );
}
