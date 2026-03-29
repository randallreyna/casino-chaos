const schedule = [
  {
    day: "Monday",
    time: "8:00 PM EST",
    game: "Blackjack Night",
    description: "Classic 21 — strategy, splits, and big bets.",
  },
  {
    day: "Wednesday",
    time: "9:00 PM EST",
    game: "Sports Betting Live",
    description: "Live picks and in-game parlays for the night's biggest matchups.",
  },
  {
    day: "Friday",
    time: "10:00 PM EST",
    game: "Baccarat & Table Games",
    description: "Baccarat streaks, roulette spins, and whatever else hits.",
  },
  {
    day: "Saturday",
    time: "7:00 PM EST",
    game: "Weekend Chaos",
    description: "Anything goes — viewer requests, challenges, and high-stakes action.",
  },
];

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="mb-4 text-center text-4xl font-bold md:text-5xl">
        Stream <span className="text-gradient">Schedule</span>
      </h1>
      <p className="mx-auto mb-12 max-w-lg text-center text-zinc-400">
        Catch the action live every week. Times are in EST and may shift — follow
        on socials for last-minute updates.
      </p>

      <div className="space-y-4">
        {schedule.map((slot) => (
          <div
            key={slot.day}
            className="card-hover flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="mb-1 flex items-center gap-3">
                <span className="text-lg font-bold text-white">{slot.day}</span>
                <span className="rounded-full bg-gold/10 px-3 py-0.5 text-xs font-medium text-gold">
                  {slot.time}
                </span>
              </div>
              <h3 className="text-base font-semibold text-zinc-200">
                {slot.game}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">{slot.description}</p>
            </div>
            <a
              href="#"
              className="shrink-0 rounded-full border border-white/20 px-5 py-2 text-center text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
            >
              Set Reminder
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
