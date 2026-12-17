import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { WhyItWorks } from "@/components/sections/WhyItWorks";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ForGuards } from "@/components/sections/ForGuards";
import { ForPartners } from "@/components/sections/ForPartners";
import { Pilot } from "@/components/sections/Pilot";
import { SayHello } from "@/components/sections/SayHello";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhyItWorks />
        <HowItWorks />
        <ForGuards />
        <ForPartners />
        <Pilot />
        <SayHello />
      </main>
      <Footer />
    </>
  );
}
