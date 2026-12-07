import { Hero } from "@/components/sections/Hero";
import { Segments } from "@/components/sections/Segments";
import { Capabilities } from "@/components/sections/Capabilities";
import { Records } from "@/components/sections/Records";
import { Closing } from "@/components/sections/Closing";

export default function Home() {
  return (
    <main>
      <Hero />
      <Segments />
      <Capabilities />
      <Records />
      <Closing />
    </main>
  );
}
