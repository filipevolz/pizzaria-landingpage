import pizzaMain from '../assets/pizza-main.png';
import flour from '../assets/flour.png';
import ingredients from '../assets/ingredients.png';
import ingredients2 from '../assets/ingredients-2.png';
import heartIcon from '../assets/heart-icon.png';
import oilItalian from '../assets/oil-italian.png';
import tomatoIcon from '../assets/chef-icon.png';
import freshIngredientsIcon from '../assets/fresh-ingredients-icon.png';
import topChiefsIcon from '../assets/top-chiefs-icon.png';
import pizzaPepperoni from '../assets/pizza-pepperoni.png';
import pizzaVeggie from '../assets/pizza-veggie.png';
import pizzaMargherita from '../assets/pizza-margherita.png';
import arrowIcon from '../assets/arrow-icon.png';

export function PizzaFeastSection() {
  return (
    <section className='bg-[#F8F7F2] px-[200px] py-[50px]'>
      <div className='flex gap-10'>
        <div className='relative'>
          {/* Arrow Icon - lado esquerdo da pizza */}
          <img 
            src={arrowIcon} 
            alt="Decorative arrow" 
            className="absolute left-0 top-50 w-20 h-40 z-5"
          />
          
          {/* Container da Pizza Principal */}
          <div className='relative'>
            {/* Main Pizza */}
            <img 
              src={pizzaMain} 
              alt="Pizza Main" 
              className='w-[800px] h-[600px] relative z-10' 
            />
            
            {/* Flour Effect - embaixo da pizza */}
            <img 
              src={flour} 
              alt="Flour effect" 
              className='absolute top-1 left-7 z-0 min-w-[50vw]' 
            />
          </div>

          {/* Heart Icon - lado direito da pizza */}
          <img 
            src={heartIcon} 
            alt="Heart decoration" 
            className="absolute right-30 top-100 w-12 h-12 z-5"
          />
        </div>

        <div className='flex flex-col gap-6'>
          <h3 className='text-[50px] font-medium text-[#B72A23] uppercase'>Feed the beast with <br /> a pizza feast</h3>
          <ul className='grid grid-cols-2 gap-10'>
            <li className='flex flex-col gap-4 max-w-[350px]'>
              <img src={oilItalian} alt="Oil Italian" className='w-[80px] h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-2xl'>Italian oil</h4>
              <p className='text-[#555555] font-medium text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
            <li className='flex flex-col gap-4 max-w-[350px] mt-12'>
              <img src={tomatoIcon} alt="Tomatoes" className='w-[80px] h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-2xl'>Tomatoes</h4>
              <p className='text-[#555555] font-medium text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
            <li className='flex flex-col gap-4 max-w-[350px]'>
              <img src={freshIngredientsIcon} alt="Fresh Ingredients" className='w-[100px] h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-2xl'>Fresh Ingredients</h4>
              <p className='text-[#555555] font-medium text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
            <li className='flex flex-col gap-4 max-w-[350px] mt-12'>
              <img src={topChiefsIcon} alt="Top Chefs" className='w-[80px] h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-2xl'>Top Chefs</h4>
              <p className='text-[#555555] font-medium text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className='flex gap-10 mt-10 justify-between'>
        <div className='max-w-[350px] flex flex-col gap-4'>
          <h3 className='text-[50px] font-medium text-[#B72A23] uppercase'>Pizza with great taste</h3>
          <p className='text-[#555555] font-medium text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
        </div>

        <div className='flex gap-10'>
          <div className='flex flex-col items-center gap-4'>
            <img src={pizzaPepperoni} alt="Pizza Pepperoni" className='w-[320px] h-[320px]' />
            <h4 className='text-[#B72A23] font-bold text-2xl'>Pepperoni</h4>
            <p className='text-[#555555] font-medium text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <span class>$39.00</span>
          </div>
          <img src={pizzaVeggie} alt="Pizza Veggie" className='w-[320px] h-[320px]' />
          <img src={pizzaMargherita} alt="Pizza Margherita" className='w-[320px] h-[320px]' />
        </div>
      </div>
    </section>
  )
}