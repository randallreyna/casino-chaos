import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              <span className="text-gradient">Casino</span>
              <span className="text-white"> Chaos</span>
            </Link>
            <p className="mt-2 text-sm text-zinc-500">
              Live streams, sports bets, and pure chaos.
            </p>
          </div>

          <SocialLinks size="sm" />
        </div>

        <div className="mt-8 border-t border-white/5 pt-8 text-center text-xs text-zinc-600">
          <p>For entertainment purposes only. Must be 21+ to participate in gambling activities.</p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()} Casino Chaos. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
