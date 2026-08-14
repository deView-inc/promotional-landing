'use client'

import {Banner} from "@/shared/ui/banner";
import {Container} from "@/shared/ui/container";

interface Props {
  className?: string
}

export const LandingCta = ({className}: Props) => {
  return (
    <Container>
      <Banner
        title="Готовы к первой сессии?"
        isArrowHidden={false}
        description="Бесплатно, без карты. Открытый код на GitHub."
        buttonLabel="Начать бесплатно"
        onButtonClick={() => console.log("начать бесплатно")}
        color="#22c55e33"
        className="bg-zinc-950 px-8 py-11"
      />
    </Container>
  )
}