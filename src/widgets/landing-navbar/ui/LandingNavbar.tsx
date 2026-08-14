"use client";

import Link from "next/link";
import {SiGithub} from "@icons-pack/react-simple-icons";
import {Glow} from "@/shared/ui/glow";
import {cn} from "@/shared/lib/utils";
import {Container} from "@/shared/ui/container";
import {Logo} from "@/shared/ui/logo";
import {Button} from "@/shared/ui/button";

interface Props {
  className?: string;
}

export const LandingNavbar = ({ className }: Props) => {
  const handleAuth = () => {
  };

  return (
    <header className={cn(className,'relative')}>
      <Container className="">
        <nav className="flex h-20 items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className=" items-center gap-2 rounded-xl px-3 py-2 text-sm text-foreground-muted transition-colors duration-200 hover:text-primary md:inline-flex"
            >
              <SiGithub size={17} />
              <span className="hidden md:block">GitHub</span>
            </Link>


            <Button
              variant="secondary"
              onClick={handleAuth}
            >
              Войти
            </Button>

            <Button
              onClick={handleAuth}
            >
              <span className="hidden sm:inline">
                Начать бесплатно
              </span>

              <span className="sm:hidden">
                Начать
              </span>
            </Button>
          </div>
        </nav>
      </Container>
      <Glow
        className=" -top-20 -left-30 hidden sm:block"
        width={500}
        opacity={0.07}
      />

      <Glow
        color="var(--ring)"
        className="right-60 bottom-5"
        width={700}
        height={200}
        opacity={0.1}
      />
    </header>
  );
};