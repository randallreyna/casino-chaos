import GameCard from "@/components/GameCard";
import SocialLinks from "@/components/SocialLinks";
import Link from "next/link";

const games = [
  {
    title: "Blackjack",
    description:
      "Watch high-stakes hands unfold live. Card counting tips, strategy breakdowns, and pure adrenaline.",
    emoji: "\uD83C\uDCCF",
  },
  {
    title: "Baccarat",
    description:
      "Player or Banker? Follow along as we ride streaks and break down the odds in real time.",
    emoji: "\uD83C\uDFB0",
  },
  {
    title: "Sports Betting",
    description:
      "Live picks, parlays, and in-game bets across NFL, NBA, MLB, UFC, and more.",
    emoji: "\uD83C\uDFC8",
  },
  {
    title: "Roulette & More",
    description:
      "From roulette spins to poker showdowns — if there's action, we're streaming it.",
    emoji: "\uD83C\uDFB2",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="shimmer absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center md:py-36">
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Welcome to{" "}
            <span className="text-gradient">Casino Chaos</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
            Live streams. Sports bets. Table games. All the action, all the
            chaos. Pull up a seat and watch the cards fly.
          </p>
          <div className="mx-auto mt-10 max-w-xl">
            <SocialLinks />
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/schedule"
              className="inline-flex h-12 items-center rounded-full border border-white/20 px-8 font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Stream Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section className="border-t border-white/5 bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
            What We <span className="text-gradient">Stream</span>
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-zinc-400">
            From the felt to the field — here's what you'll catch on stream.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {games.map((game) => (
              <GameCard key={game.title} {...game} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Don&apos;t miss the <span className="text-gradient">Chaos</span>
          </h2>
          <p className="mx-auto mt-4 mb-8 max-w-lg text-zinc-400">
            Follow everywhere so you never miss a stream, clip, or hot take.
          </p>
          <div className="mx-auto max-w-xl">
            <SocialLinks />
          </div>
        </div>
      </section>
    </>
  );
}
