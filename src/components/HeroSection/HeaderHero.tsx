import { ShoppingCart } from "lucide-react";
import { Logo } from "./heroSectionStyle";

export function HeaderHero() {
  return (
    <header className="flex justify-between items-center pt-[50px] mx-[200px]">
      <nav>
        <ul className="flex items-center gap-10 font-semibold text-base">
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">Home</li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">Sobre nós</li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">Menu</li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">Contato</li>
        </ul>
      </nav>
      <Logo className="text-4xl font-bold">Forno Nobre</Logo>
      <nav>
        <ul className="flex items-center gap-10 font-semibold text-base">
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">Entrar</li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">Registrar-se</li>
          <li className="flex items-center gap-2 text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <span>
              <ShoppingCart size={20} />
            </span>
            Carrinho
          </li>
        </ul>
      </nav>
    </header>
  )
}