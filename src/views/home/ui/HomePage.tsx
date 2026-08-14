import {LandingNavbar} from "@/widgets/landing-navbar"
import {LandingHero} from "@/widgets/landing-hero";
import {LandingFeatures} from "@/widgets/landing-features";
import {LandingCta} from "@/widgets/landing-cta";
import {LandingFooter} from "@/widgets/landing-footer";

export function HomePage() {
  return (
    <div className="min-h-screen">
      <LandingNavbar />
     <main>
        <LandingHero />
        <LandingFeatures />
        <LandingCta />
      </main>
      <LandingFooter/>
    </div>
  )
}
