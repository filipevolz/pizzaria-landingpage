import pizzaTicken from "../assets/pizza-ticken.png";
import saucesAndPizza from "../assets/sauces-and-pizza.png";

export function OrderSection() {
  return (
    <section>
      <div className="grid grid-cols-3 w-full items-center border-b border-[#B72A23]">
        <img src={pizzaTicken} alt="Pizza Ticken" />
        <div className="flex flex-col gap-4 items-center justify-center">
          <h3 className="text-[50px] font-medium text-[#B72A23] uppercase">
            Order Now
          </h3>
          <p className="text-[#555555] font-medium text-base text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia quo
            sequi delectus. Repudiandae unde veritatis inventore facere, magni
            sequi rem totam aliquam quibusdam neque quae ipsam, quia aperiam!
          </p>
          <button className="bg-[#B72A23] font-semibold text-white w-[240px] h-[60px] rounded-4xl uppercase hover:bg-[#A01F1A] transition-colors duration-300 cursor-pointer">
            Order Now
          </button>
        </div>
        <img src={saucesAndPizza} alt="Sauces and Pizza" className="h-full" />
      </div>

      <div id="menu" className="flex flex-col items-center justify-center py-8">
        <div>
          <h4
            className="text-[40px] font-medium text-[#B72A23]"
            style={{
              fontFamily: "Oleo Script",
            }}
          >
            Order Best Pizza
          </h4>

          <ul className="grid grid-cols-2 gap-10 max-w-4xl mx-auto justify-center items-start">
            <li className="flex flex-col gap-2 text-black">
              <div className="flex items-center gap-2">
                <h5 className="font-bold text-xl">Buffalo</h5>
                <div className="text-[#B72A23] font-semibold text-center">
                  .................................................................
                </div>
                <span className="font-bold text-lg">$49.00</span>
              </div>
              <p className="text-[#555555] text-sm leading-relaxed">
                Tomato sauce, mozzarella, virgin olive oil, fresh basil, garlic,
                pesto sos, mayo and ketchup flavours
              </p>
            </li>
            <li className="flex flex-col gap-2 text-black">
              <div className="flex items-center gap-2">
                <h5 className="font-bold text-xl">Buffalo</h5>
                <div className="text-[#B72A23] font-semibold text-center">
                .................................................................
                </div>
                <span className="font-bold text-lg">$49.00</span>
              </div>
              <p className="text-[#555555] text-sm leading-relaxed">
                Tomato sauce, mozzarella, virgin olive oil, fresh basil, garlic,
                pesto sos, mayo and ketchup flavours
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
