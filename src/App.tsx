import { HeaderContact } from "./components/HeaderContact";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { SchedulingSection } from "./components/SchedulingSection";
import { PizzaFeastSection } from "./components/PizzaFeastSection";

export function App() {
  return (
    <div className="min-h-screen h-screen flex flex-col">
      <HeaderContact />
      <div className="flex-1">
        <HeroSection />
      </div>
      <SchedulingSection />
      <PizzaFeastSection />
    </div>
  )
}