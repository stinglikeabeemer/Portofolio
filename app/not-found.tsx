import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { Blob } from "@/components/site/Blob";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] flex-col items-center justify-center px-5 pt-24 text-center">
      <Blob size={180} mood="sad" unplugged track={false} label="Colokan the blob, sad and unplugged" />
      <p className="mt-2 text-[clamp(5rem,18vw,10rem)] font-extrabold leading-none tracking-[-0.06em] text-ink">
        4<span className="text-pop-coral">0</span>4
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">Page not found.</h1>
      <p className="mt-3 max-w-md text-lg text-muted">
        Colokan pulled the plug on this one. The page doesn&apos;t exist, or the link has a typo.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>
    </main>
  );
}
