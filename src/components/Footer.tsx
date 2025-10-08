import { Logo } from "./HeroSection/heroSectionStyle";

export function Footer() {
  return (
    <footer className="flex flex-col">
      <div className="flex justify-evenly items-center py-10">
        <div className="flex flex-col gap-2 text-[#2D2D2D] items-center justify-center">
          <h6 className="font-bold text-2xl">Entre em Contato</h6>
          <span>+012-345-6789</span>
          <span>Pizzaforno@contact.com</span>
          <span>9889 El Salvador, Street name 123</span>
        </div>

        <div
          style={{
            borderRight: "1px solid black",
            padding: "20px",
            borderLeft: "1px solid black",
          }}
        >
          <Logo className="text-4xl font-bold !text-[#B72A23]">
            Forno Nobre
          </Logo>
        </div>

        <div className="flex flex-col gap-2 text-[#2D2D2D] items-center justify-center">
          <h6 className="font-bold text-2xl">Horário de Funcionamento</h6>
          <span>Segunda/Sexta: 9:00 - 23:00</span>
          <span>Sábado 10:00-21:00</span>
          <span>Domingo Fechado</span>
        </div>
      </div>

      <div className="flex justify-center items-center gap-2 text-[#2D2D2D] border-t border-[#2D2D2D] p-4">
        <span>Copyright @ 2025</span>
        <span>Todos os direitos reservados</span>
      </div>
    </footer>
  );
}
