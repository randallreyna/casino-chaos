interface GameCardProps {
  title: string;
  description: string;
  emoji: string;
}

export default function GameCard({ title, description, emoji }: GameCardProps) {
  return (
    <div className="card-hover rounded-xl border border-white/10 bg-white/5 p-6">
      <div className="mb-4 text-4xl">{emoji}</div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
    </div>
  );
}
