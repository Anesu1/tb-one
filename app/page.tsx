import Hero from "@/components/sections/Hero";
import CompanyOverview from "@/components/sections/CompanyOverview";
import MissionVisionValues from "@/components/sections/MissionVisionValues";
import ServicePortfolio from "@/components/sections/ServicePortfolio";
import WhoWeServe from "@/components/sections/WhoWeServe";
import ContactProfile from "@/components/sections/ContactProfile";
import Clients from "@/components/sections/Clients";
import Impact from "@/components/sections/Impact";
import FeaturedWorks from "@/components/sections/FeaturedWorks";
import Solutions from "@/components/sections/Solutions";
import Process from "@/components/sections/Process";
import Why from "@/components/sections/Why";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Awards from "@/components/sections/Awards";
import Blog from "@/components/sections/Blog";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Hero />
      <CompanyOverview />
      <MissionVisionValues />
      <ServicePortfolio />
      <WhoWeServe />
      <ContactProfile />
      <Clients />
      <Impact />
      <FeaturedWorks />
      <Solutions />
      <Process />
      <Why />
      <Pricing />
      <Testimonials />
      <Awards />
      <Blog />
      <FAQ />
    </div>
  );
}
