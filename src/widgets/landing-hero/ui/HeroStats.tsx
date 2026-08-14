import {cn} from "@/shared/lib/utils";

interface StatItem {
  value: string;
  suffix?: string;
  label: string;
}

const stats: StatItem[] = [
  { value: '12k+', label: 'интервью проведено' },
  { value: '40+', label: 'языков и стеков' },
  { value: '4.9', suffix: '/5', label: 'средняя оценка' },
];
interface Props{
  className?: string
}
export const HeroStats = ({className}:Props) => {
  return (
    <div className={cn("flex flex-wrap gap-7 text-chart-1",className)}>
      {stats.map((stat) => (
        <div key={stat.label} >
          <div className="text-2xl font-bold">
            {stat.value}
            {stat.suffix && <span className="text-chart-2">{stat.suffix}</span>}
          </div>
          <div className="text-[13px] text-chart-2">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};