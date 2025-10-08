import { HeaderHero } from "./HeaderHero";
import { HeroSectionContainer, Title, TomatoIcon } from "./heroSectionStyle";
import tomatoImage from '../../assets/tomato.png';

export function HeroSection () {
  return (
    <HeroSectionContainer>
      <HeaderHero />
      <main className="flex flex-col flex-1 ml-[200px] justify-center gap-6">
        <div className="relative">
          <TomatoIcon 
            src={tomatoImage} 
            alt="Decorative tomato branch"
          />
          <Title>Todas as melhores <br /> coisas são redondas</Title>
        </div>
        <button className="bg-[#B72A23] font-semibold text-white w-[240px] h-[60px] rounded-3xl uppercase hover:bg-[#A01F1A] transition-colors duration-300 cursor-pointer">Peça agora</button>
      </main>
    </HeroSectionContainer>
  )
}