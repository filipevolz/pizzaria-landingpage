import { HeaderHero } from "./HeaderHero";
import { HeroSectionContainer, Title, TomatoIcon } from "./heroSectionStyle";
import tomatoImage from '../../assets/tomato.png';

export function HeroSection () {
  return (
    <HeroSectionContainer>
      <HeaderHero />
      <main className="flex flex-col flex-1 px-4 md:px-8 lg:ml-[200px] justify-center gap-4 md:gap-6 items-center md:items-start">
        <div className="relative">
          <TomatoIcon 
            src={tomatoImage} 
            alt="Decorative tomato branch"
            className="hidden lg:block"
          />
          <Title className="text-center md:text-left">Todas as melhores <br /> coisas são redondas</Title>
        </div>
        <button className="bg-[#B72A23] font-semibold text-white w-[200px] md:w-[240px] h-[50px] md:h-[60px] rounded-3xl uppercase hover:bg-[#A01F1A] transition-colors duration-300 cursor-pointer">Peça agora</button>
      </main>
    </HeroSectionContainer>
  )
}