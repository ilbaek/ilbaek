import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafafa] px-4 text-center">
      <BrandMark />
      <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400">
        404 · Not Found
      </p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
        This page is not in the hub.
      </h1>
      <p className="mt-2 max-w-md text-sm text-zinc-600">
        The code or link does not match a live ILBAEK tool.
      </p>
      <Link
        href="/en"
        className="mt-6 inline-flex h-10 items-center rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
      >
        Back to ILBAEK
      </Link>
    </div>
  );
}
