import {Container} from "@/shared/ui/container";

interface Props {
  className?: string
}

export const LandingFooter = ({className}: Props) => {
  return (
    <footer className="text-chart-2 mt-6 mb-10 ">
      <Container className="flex justify-between flex-wrap g-1">
        <p>© 2026 devduo</p>
        <p>сделано для тех, кто готовится по-настоящему</p>
      </Container>

    </footer>
  )
}