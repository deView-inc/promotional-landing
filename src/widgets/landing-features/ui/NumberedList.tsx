import {Container} from "@/shared/ui/container";

interface StepItem {
  number: string;
  title: string;
  description: string;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Найди партнёра или создай сессию',
    description:
      'Открой витрину, отфильтруй по стеку и уровню, откликнись на карточку.',
  },
  {
    number: '02',
    title: 'Проведите интервью вживую',
    description:
      'Камера, общий редактор, таймер. Бот в Telegram уведомит о старте.',
  },
  {
    number: '03',
    title: 'Оцените и сохраните результат',
    description:
      'Обратная связь и оценка попадают в историю и влияют на лидерборд.',
  },
];

export const NumberedList = () => {
  return (
    <Container className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {STEPS.map(({ number, title, description }) => (
        <div key={number}>
          <h3 className="text-[15px] font-semibold text-chart-1">
            <span className="text-primary">{number}</span>{' '}
            {title}
          </h3>
          <p className="mt-2 text-sm text-chart-2">{description}</p>
        </div>
      ))}
    </Container>
  );
};