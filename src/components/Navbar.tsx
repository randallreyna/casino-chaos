import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/schedule", label: "Stream Schedule" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-gradient">Casino</span>
          <span className="text-white"> Chaos</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu — CSS-only with <details> */}
        <details className="group md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg text-zinc-400 active:bg-white/10 [&::-webkit-details-marker]:hidden">
            <svg
              className="h-6 w-6 group-open:hidden"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              className="hidden h-6 w-6 group-open:block"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </summary>
          <div className="absolute left-0 right-0 top-full border-t border-white/10 bg-black/95 px-6 py-4 backdrop-blur-md">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </nav>
  );
}
