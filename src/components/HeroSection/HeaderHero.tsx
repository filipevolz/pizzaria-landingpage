import { ShoppingCart, Menu, X } from "lucide-react";
import { Logo } from "./heroSectionStyle";
import { useState } from "react";

export function HeaderHero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="flex justify-between items-center pt-6 md:pt-8 lg:pt-[50px] px-4 md:px-8 lg:mx-[200px]">
      {/* Logo - sempre visível */}
      <Logo className="text-2xl md:text-3xl lg:text-4xl font-bold order-2 md:order-2">Forno Nobre</Logo>

      {/* Menu Hambúrguer - Mobile */}
      <button 
        className="md:hidden text-white z-50 order-1"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Menu Desktop - Navegação Esquerda */}
      <nav className="hidden md:flex order-1">
        <ul className="flex items-center gap-4 lg:gap-10 font-semibold text-sm lg:text-base">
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

      {/* Menu Desktop - Navegação Direita */}
      <nav className="hidden md:flex order-3">
        <ul className="flex items-center gap-4 lg:gap-10 font-semibold text-sm lg:text-base">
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
              <span className="hidden lg:inline">Carrinho</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Carrinho - Mobile */}
      <a href="/cart" className="md:hidden text-white order-3">
        <ShoppingCart size={24} />
      </a>

      {/* Menu Mobile - Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-[#B72A23] z-40 md:hidden flex flex-col items-center justify-center gap-8">
          <nav>
            <ul className="flex flex-col items-center gap-6 font-semibold text-lg">
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="/" onClick={() => setIsMenuOpen(false)}>Home</a>
              </li>
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="#about-us" onClick={() => setIsMenuOpen(false)}>Sobre nós</a>
              </li>
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
              </li>
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contato</a>
              </li>
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="/login" onClick={() => setIsMenuOpen(false)}>Entrar</a>
              </li>
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="/register" onClick={() => setIsMenuOpen(false)}>Registrar-se</a>
              </li>
              <li className="text-white hover:text-red-300 transition-colors duration-300">
                <a href="/cart" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2">
                  <ShoppingCart size={20} />
                  Carrinho
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}