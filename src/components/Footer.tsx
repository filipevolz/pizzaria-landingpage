import { Logo } from "./HeroSection/heroSectionStyle";

export function Footer() {
  return (
    <footer className="flex flex-col">
      <div className="flex flex-col md:flex-row justify-evenly items-center py-6 md:py-10 gap-8 md:gap-4 px-4">
        <div className="flex flex-col gap-2 text-[#2D2D2D] items-center justify-center text-center">
          <h6 className="font-bold text-xl md:text-2xl">Entre em Contato</h6>
          <span className="text-sm md:text-base">+012-345-6789</span>
          <span className="text-sm md:text-base">Pizzaforno@contact.com</span>
          <span className="text-sm md:text-base">9889 El Salvador, Street name 123</span>
        </div>

        <div className="flex items-center justify-center md:border-r md:border-l border-black px-4 md:px-8 py-4 md:py-0">
          <Logo className="text-3xl md:text-4xl font-bold !text-[#B72A23] !text-center">
            Forno Nobre
          </Logo>
        </div>

        <div className="flex flex-col gap-2 text-[#2D2D2D] items-center justify-center text-center">
          <h6 className="font-bold text-xl md:text-2xl">Horário de Funcionamento</h6>
          <span className="text-sm md:text-base">Segunda/Sexta: 9:00 - 23:00</span>
          <span className="text-sm md:text-base">Sábado 10:00-21:00</span>
          <span className="text-sm md:text-base">Domingo Fechado</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-2 text-[#2D2D2D] border-t border-[#2D2D2D] p-4 text-sm md:text-base text-center">
        <span>Copyright @ 2025</span>
        <span>Todos os direitos reservados</span>
      </div>
    </footer>
  );
}
