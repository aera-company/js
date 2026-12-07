import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Segments } from "@/components/sections/Segments";
import { Capabilities } from "@/components/sections/Capabilities";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { Closing } from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Segments />
        <Capabilities />
        <Infrastructure />
      </main>
      <Closing />
    </>
  );
}
