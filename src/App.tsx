import { HeaderContact } from "./components/HeaderContact";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { SchedulingSection } from "./components/SchedulingSection";
import { PizzaFeastSection } from "./components/PizzaFeastSection";
import { LovePizzaBanner } from "./components/LovePizzaBanner";
import { OrderSection } from "./components/MenuSection";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen h-screen flex flex-col">
      <HeaderContact />
      <div className="flex-1">
        <HeroSection />
      </div>
      <SchedulingSection />
      <PizzaFeastSection />
      <LovePizzaBanner />
      <OrderSection />
      <Footer />
    </div>
  )
}