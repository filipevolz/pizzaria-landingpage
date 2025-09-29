import { ShoppingCart } from "lucide-react";
import { Logo } from "./heroSectionStyle";

export function HeaderHero() {
  return (
    <header className="flex justify-between items-center pt-[50px] mx-[200px]">
      <nav>
        <ul className="flex items-center gap-10 font-semibold text-base">
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="/">Home</a>
          </li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="#about-us">Sobre nós</a>
          </li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="#menu">Menu</a>
          </li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="#contact">Contato</a>
          </li>
        </ul>
      </nav>
      <Logo className="text-4xl font-bold">Forno Nobre</Logo>
      <nav>
        <ul className="flex items-center gap-10 font-semibold text-base">
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="/login">Entrar</a>
          </li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="/register">Registrar-se</a>
          </li>
          <li className="text-white hover:text-red-500 hover:scale-105 transition-colors duration-300 cursor-pointer">
            <a href="/cart" className="flex items-center gap-2">
              <span>
                <ShoppingCart size={20} />
              </span>
              Carrinho
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}