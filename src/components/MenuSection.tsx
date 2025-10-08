import pizzaTicken from "../assets/pizza-ticken.png";
import saucesAndPizza from "../assets/sauces-and-pizza.png";
import pizza from "../assets/pizza.png";
import slicePizza from "../assets/slice-pizza.png";
import sideBgPizza from "../assets/side-bar-bg.png";
import pizzaCheesePull from "../assets/pizza-cheese-pull.png";
import pizzaCutSlice from "../assets/pizza-cut-slice.png";
import arrow from '../assets/arrow-icon.png'
import flour from '../assets/flour.png'
import tomatoRed from '../assets/tomato-red.png'

import pizzaWithBasil from '../assets/pizza-with-basil.png'
import pizzSlicedTopView from '../assets/pizza-sliced-top-view.png'
import pizzaDeliveryBox from '../assets/pizza-delivery-box.png'
import pizzaSharing from '../assets/pizza-sharing.png'
import pizzaTimeTastyItalian from '../assets/pizza-time-tasty-homemade-traditional-pizza-italian.png'
import menuData from "./menu.json";
import { LovePizzaBanner } from "./LovePizzaBanner";

export function OrderSection() {
  return (
    <section>
      <div className="grid grid-cols-3 w-full items-center border-b border-[#B72A23]">
        <img src={pizzaTicken} alt="Pizza Ticken" />
        <div className="flex flex-col gap-4 items-center justify-center">
          <h3 className="text-[50px] font-medium text-[#B72A23] uppercase">
            Peça Agora
          </h3>
          <p className="text-[#555555] font-medium text-base text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia quo
            sequi delectus. Repudiandae unde veritatis inventore facere, magni
            sequi rem totam aliquam quibusdam neque quae ipsam, quia aperiam!
          </p>
          <button className="bg-[#B72A23] font-semibold text-white w-[240px] h-[60px] rounded-4xl uppercase hover:bg-[#A01F1A] transition-colors duration-300 cursor-pointer">
            Peça Agora
          </button>
        </div>
        <img src={saucesAndPizza} alt="Sauces and Pizza" className="h-full" />
      </div>

      <div id="menu" className="flex items-center justify-between">
        <div>
          <img src={sideBgPizza} alt="" />
          <img src={sideBgPizza} alt="" />
          <img src={sideBgPizza} alt="" />
        </div>
        <div className="flex flex-col gap-6">
          <h4
            className="text-[40px] font-medium text-[#B72A23]"
            style={{
              fontFamily: "Oleo Script",
            }}
          >
            Peça as Melhores Pizzas
          </h4>

          <ul className="grid grid-cols-2 gap-10 gap-x-25 max-w-5xl mx-auto justify-center items-start">
            {menuData.pizzas.map((pizza) => (
              <li key={pizza.id} className="flex flex-col gap-2 text-black">
                <div className="flex items-center gap-2">
                  <h5 className="font-bold text-xl">{pizza.name}</h5>
                  <div className="flex-1 text-[#B72A23] font-semibold text-center overflow-hidden">
                    <span className="inline-block w-full">
                      {".".repeat(100)}
                    </span>
                  </div>
                  <span className="font-bold text-lg">${pizza.price}.00</span>
                </div>
                <p className="text-[#555555] text-sm leading-relaxed">
                  {pizza.ingredients.join(", ")}
                </p>
              </li>
            ))}
          </ul>
          <div className="flex justify-between items-center pt-10 gap-10">
            <img src={slicePizza} alt="Pizza Menu" />
            <div className="flex flex-col gap-6 items-center">
              <button className="bg-[#B72A23] font-semibold text-white w-[240px] h-[60px] rounded-4xl uppercase hover:bg-[#A01F1A] transition-colors duration-300 cursor-pointer">
                Peça agora
              </button>
              <p className="text-[#555555] text-center">
                * Ofertas disponíveis apenas para pedidos de retirada e entrega.
              </p>
            </div>
            <img src={pizza} alt="Pizza Menu" />
          </div>
        </div>
        <div>
          <img src={sideBgPizza} alt="" />
          <img src={sideBgPizza} alt="" />
          <img src={sideBgPizza} alt="" />
        </div>
      </div>

      <div className="grid grid-cols-2 border-2 border-[#B72A23]">
        <img src={pizzaCutSlice} alt="" className="z-20" />
        <div className="flex flex-col gap-4 px-30 justify-center relative">
          <img src={arrow} alt="" className="absolute top-35 left-10 w-15" />
          <img src={flour} alt="" className="absolute top-15 left-125 transform rotate-340 z-10" />
          <h4
            className="text-[40px] font-medium text-[#B72A23] uppercase w-[350px]"
            style={{
              fontFamily: "Oleo Script",
            }}
          >
            duas pizzas pelo preço de uma
          </h4>
          <p className="text-[#555555] text-sm leading-relaxed w-[500px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[#2D2D2D] font-bold text-2xl w-[500px]">
            <li>
              <span className="text-[#B72A23] pr-4">•</span>Cappriciosa
            </li>
            <li>
              <span className="text-[#B72A23] pr-4">•</span>Funghi Rosa
            </li>
            <li>
              <span className="text-[#B72A23] pr-4">•</span>Vesuvio
            </li>
            <li>
              <span className="text-[#B72A23] pr-4">•</span>Pepperoni
            </li>
            <li>
              <span className="text-[#B72A23] pr-4">•</span>Quatri Stagione
            </li>
            <li>
              <span className="text-[#B72A23] pr-4">•</span>Stivale
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 px-30 justify-center relative">
          <img src={arrow} alt="" className="absolute top-35 left-10 w-15" />
          <img src={flour} alt="" className="absolute bottom-35 left-105 transform rotate-240 z-10" />
          
          <h4
            className="text-[40px] font-medium text-[#B72A23] uppercase w-[350px]"
            style={{
              fontFamily: "Oleo Script",
            }}
          >
            a especialidade da casa
          </h4>
          <p className="text-[#555555] text-sm leading-relaxed w-[450px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <button className="bg-[#B72A23] font-semibold text-white w-[240px] h-[60px] rounded-4xl uppercase hover:bg-[#A01F1A] transition-colors duration-300 cursor-pointer">peça agora</button>
          <img src={tomatoRed} alt="" className="absolute bottom-35 left-105 z-10" />
        </div>
        <img src={pizzaCheesePull} alt="" className="z-20" />
      </div>

      <div className="flex w-full justify-between py-15">
        <img src={pizzaTimeTastyItalian} alt="" className="rounded-2xl h-[350px]" />
        <img src={pizzaDeliveryBox} alt="" className="rounded-2xl h-[350px]" />
        <img src={pizzSlicedTopView} alt="" className="rounded-2xl h-[350px]" />
        <img src={pizzaWithBasil} alt="" className="rounded-2xl h-[350px]" />
        <img src={pizzaSharing} alt="" className="rounded-2xl h-[350px]" />
      </div>

      <LovePizzaBanner theme="red" />
    </section>
  );
}
