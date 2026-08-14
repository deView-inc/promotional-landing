interface Participant {
  initials: string;
  name: string;
  hue: number;
}

const participants: Participant[] = [
  { initials: "МГ", name: "Марк", hue: 265 },
  { initials: "АЛ", name: "Вы", hue: 128 },
];

export const ParticipantsPanel = () => {
  return (
    <div className="flex flex-row items-center gap-2 border-t border-border bg-background p-2.5 text-chart-2 md:flex-col md:items-stretch md:border-l md:border-t-0">
      {participants.map((p) => (
        <div
          key={p.name}
          className="relative grid size-12 shrink-0 place-items-center rounded-lg select-none md:size-auto md:aspect-square"
          style={{
            background: `linear-gradient(150deg, hsl(${p.hue} 46% 20%), #0d0f13)`,
          }}
        >
          <span
            className="text-sm font-bold"
            style={{
              color: `hsl(${p.hue} 85% 76%)`,
            }}
          >
            {p.initials}
          </span>

          <span className="absolute bottom-1 left-1 hidden font-mono text-[9px] text-foreground-muted md:block">
            {p.name}
          </span>
        </div>
      ))}

      <div className="ml-auto font-mono text-[9.5px] leading-relaxed text-foreground-subtle md:mt-auto md:ml-0 md:text-center">
        2 в сети
        <br />
        синхронно
      </div>
    </div>
  );
};