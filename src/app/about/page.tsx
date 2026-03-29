export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="mb-4 text-center text-4xl font-bold md:text-5xl">
        About <span className="text-gradient">Casino Chaos</span>
      </h1>

      <div className="mt-12 space-y-6 text-lg leading-relaxed text-zinc-400">
        <p>
          Casino Chaos is a live streaming channel dedicated to the thrill of the
          game. From the blackjack table to the sportsbook, we bring you
          real-time action, honest plays, and unfiltered reactions.
        </p>
        <p>
          Whether it's breaking down sports betting strategy, riding baccarat
          streaks, or hitting the roulette wheel on a Friday night — the goal is
          simple: entertainment, transparency, and a community that rides
          together.
        </p>
        <p>
          This isn't about flexing wins or hiding losses. Every bet is live,
          every hand is real, and the chat decides half the chaos. Pull up, say
          what's up, and let's see what the cards have in store.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
          <div className="text-3xl font-bold text-gradient">100%</div>
          <div className="mt-1 text-sm text-zinc-500">Live & Unscripted</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
          <div className="text-3xl font-bold text-gradient">4x</div>
          <div className="mt-1 text-sm text-zinc-500">Streams Per Week</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
          <div className="text-3xl font-bold text-gradient">21+</div>
          <div className="mt-1 text-sm text-zinc-500">Community Only</div>
        </div>
      </div>
    </div>
  );
}
