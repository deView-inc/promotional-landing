"use client"

import {ArrowRight, Play} from "lucide-react";
import {cn} from "@/shared/lib/utils";
import {Container} from "@/shared/ui/container"
import {HeroBadge} from "./HeroBadge"
import {HeroStats} from "./HeroStats";
import {CodeWindow} from "./CodeWindow/CodeWindow";
import {Button} from "@/shared/ui/button";
import {Section} from "@/shared/ui/section";

interface Props {
  className?: string;
  onCreateSession?: () => void;
  onOpenDemoRoom?: () => void;
}

export const LandingHero = ({
                              className,
                              onCreateSession,
                              onOpenDemoRoom,
                            }: Props) => {
  return (
    <Section className={className}>
      <Container
        className={cn(
          "grid items-center justify-center  lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20",className
        )}
      >
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <HeroBadge />

          <h1 className="mt-5 text-4xl font-bold leading-none tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Технические интервью
            <br />
            <span className="text-primary">
                в реальном коде.
              </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-chart-2 leading-8  sm:text-lg lg:mx-0">
            Видео, совместный редактор с подсветкой и автокомплитом,
            подсказки ИИ и обратная связь — в одном окне.
            Собеседуйте кандидатов или тренируйтесь друг с другом.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button
              size="large"
              onClick={onCreateSession}
            >
              Создать сессию
              <ArrowRight
                size={18}
                strokeWidth={1.5}
              />
            </Button>

            <Button
              variant="secondary"
              size="large"
              onClick={onOpenDemoRoom}
            >
              Смотреть демо-комнату
              <Play size={16} />
            </Button>
          </div>
            <HeroStats  className="mt-10" />
        </div>
          <CodeWindow className="order-1  w-full max-w-2xl lg:order-2 lg:max-w-none" />

      </Container>
    </Section>
  );
};