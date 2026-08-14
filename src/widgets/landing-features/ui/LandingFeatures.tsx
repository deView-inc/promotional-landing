"use client";

import {Card} from '@/shared/ui/card';
import {Code, Sparkles, SquareStack, Trophy} from 'lucide-react';
import {Container} from "@/shared/ui/container";
import {ComponentType} from 'react';
import {NumberedList} from "./NumberedList";
import {Section} from "@/shared/ui/section";

interface FeatureItem {
  icon: ComponentType<{ size?: number; className?: string }>;
  iconClassName?: string;
  title: string;
  description: string;
}

const FEATURES: FeatureItem[] = [
  {
    icon: Code,
    iconClassName: 'text-primary',
    title: 'Совместный редактор',
    description:
      'Подсветка синтаксиса и автокомплит. Все правки видны участникам мгновенно.',
  },
  {
    icon: SquareStack,
    iconClassName: 'text-primary',
    title: 'Витрина участников',
    description:
      'Карточка со стеком и уровнем. Откликнулся — и создаётся сессия на двоих.',
  },
  {
    icon: Sparkles,
    iconClassName: 'text-ring',
    title: 'Подсказки ИИ',
    description:
      'Три подсказки за сессию. Не даёт ответ — направляет. Видят все участники.',
  },
  {
    icon: Trophy,
    iconClassName: 'text-primary',
    title: 'Лидерборд и история',
    description:
      'Оценки 0–10, обратная связь для себя и топ участников по числу интервью.',
  },
];

export const LandingFeatures = () => {
  return (
    <Section className="mb-15">
      <Container >
        <p className="text-chart-2 mb-5">Всё для интервью в одном окне</p>
        <div className="grid grid-cols-1 gap-4 text-chart-2 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {FEATURES.map(({icon: Icon, iconClassName, title, description}) => (
            <Card
              key={title}
              layout="feature"
              icon={<Icon
                size={20}
                className={iconClassName}
              />}
              title={title}
            >
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </Container>
      <NumberedList />
    </Section>
  );
};