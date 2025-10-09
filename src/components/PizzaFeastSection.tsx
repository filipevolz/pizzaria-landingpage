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
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function PizzaFeastSection() {

  const el = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    // Só executa animações em desktop (largura >= 1024px)
    const isDesktop = window.innerWidth >= 1024;
    
    if (!isDesktop) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Animação da pizza principal (rotação contínua)
      gsap.fromTo("#main-pizza", {
        x: -100,
        opacity: 0,
      }, {
        x: 0,
        opacity: 1,
        duration: 1.5,
        delay: 0.3,
        ease: "power2.out"
      });

      gsap.to("#main-pizza", {
        scale: 1.1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: 2
      });

      // Animação do efeito de farinha (float)
      gsap.to("#flour-effect", {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });

      // Animação dos ingredientes laterais (entrada)
      gsap.fromTo("#ingredients-left", {
        x: -100,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 1.5,
        delay: 0.3,
        ease: "power2.out"
      });

      gsap.fromTo("#ingredients-right", {
        x: 100,
        opacity: 0
      }, {
        x: 0,
        opacity: 1,
        duration: 1.5,
        delay: 0.5,
        ease: "power2.out"
      });

      // Animação dos ícones decorativos
      gsap.fromTo("#arrow-icon", {
        x: -50,
        opacity: 0,
        rotation: -45
      }, {
        x: 0,
        opacity: 1,
        rotation: 0,
        duration: 1.2,
        delay: 0.7,
        ease: "back.out(1.7)"
      });

      gsap.fromTo("#heart-icon", {
        scale: 0,
        opacity: 0,
        rotation: 180
      }, {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1,
        delay: 1,
        ease: "back.out(1.7)"
      });

      // Animação do coração (pulsar)
      gsap.to("#heart-icon", {
        scale: 1.2,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: 2
      });

      // Animação dos títulos
      gsap.fromTo("#main-title", {
        y: 50,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        delay: 0.8,
        ease: "power2.out"
      });

      gsap.fromTo("#second-title", {
        y: 50,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        scrollTrigger: {
          trigger: "#second-title",
          start: "top 80%",
          end: "bottom 20%"
        },
        ease: "power2.out"
      });

      // Animação da lista de características
      gsap.fromTo(".feature-item", {
        y: 60,
        opacity: 0,
        scale: 0.8
      }, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: "#features-list",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.to("#pizza-pepperoni-img", {
        scale: 1.1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: 2
      });

      gsap.to("#pizza-veggie-img", {
        scale: 1.1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: 2
      });

      gsap.to("#pizza-margherita-img", {
        scale: 1.1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: 2
      });

      // Timeline para as pizzas com ScrollTrigger
      tl.current = gsap.timeline({
        scrollTrigger: {
          trigger: ".pizza-item",
          scrub: true,
          start: "top 800px",
          end: "bottom 900px",
        }
      })
      .fromTo("#pizza-pepperoni", {
        x: 160,
        opacity: 0,
        rotate: 180,
      }, {
        rotate: 0,
        x: 0,
        opacity: 1,
      })
      .fromTo("#pizza-veggie", {
        x: 160,
        opacity: 0,
        rotate: 180,
      }, {
        x: 0,
        opacity: 1,
        rotate: 0,
      })
      .fromTo("#pizza-margherita", {
        x: 160,
        opacity: 0,
        rotate: 180
      }, {
        x: 0,
        opacity: 1,
        rotate: 0,
      })
    }, el)

    return () => {
      ctx.revert();
    }
  }, [])

  return (
    <section ref={el} className='bg-[#F8F7F2] px-4 md:px-8 lg:px-[200px] py-8 md:py-[50px] relative'>
      <img id="ingredients-left" src={ingredients} alt="" className='absolute left-0 top-100 w-[250px] h-[400px] hidden lg:block' />
      <img id="ingredients-right" src={ingredients2} alt="" className='absolute right-0 top-0 w-[250px] h-[400px] hidden lg:block' />

      <div className='flex flex-col lg:flex-row gap-6 md:gap-10'>
        <div className='relative flex justify-center lg:justify-start'>
          {/* Arrow Icon - lado esquerdo da pizza */}
          <img 
            id="arrow-icon"
            src={arrowIcon} 
            alt="Decorative arrow" 
            className="absolute left-0 top-50 w-20 h-40 z-5 hidden lg:block"
          />
          
          {/* Container da Pizza Principal */}
          <div className='relative'>
            {/* Main Pizza */}
            <img 
              id="main-pizza"
              src={pizzaMain} 
              alt="Pizza Main" 
              className='w-full max-w-[400px] md:max-w-[600px] lg:w-[800px] h-auto lg:h-[600px] relative z-10' 
            />
            
            {/* Flour Effect - embaixo da pizza */}
            <img 
              id="flour-effect"
              src={flour} 
              alt="Flour effect" 
              className='absolute top-1 left-7 z-0 min-w-[50vw] hidden lg:block' 
            />
          </div>

          {/* Heart Icon - lado direito da pizza */}
          <img 
            id="heart-icon"
            src={heartIcon} 
            alt="Heart decoration" 
            className="absolute right-30 top-100 w-12 h-12 z-5 hidden lg:block"
          />
        </div>

        <div className='flex flex-col gap-4 md:gap-6'>
          <h3 id="main-title" className='text-2xl md:text-3xl lg:text-[50px] font-medium text-[#B72A23] uppercase text-center lg:text-left'>Mate a fome com <br className='hidden lg:block' /> um banquete de pizza</h3>
          <ul id="features-list" className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10'>
            <li className='flex flex-col gap-2 md:gap-4 max-w-full md:max-w-[350px] feature-item'>
              <img src={oilItalian} alt="Oil Italian" className='w-[60px] h-[60px] md:w-[80px] md:h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-xl md:text-2xl'>Azeite Italiano</h4>
              <p className='text-[#555555] font-medium text-sm md:text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
            <li className='flex flex-col gap-2 md:gap-4 max-w-full md:max-w-[350px] md:mt-12 feature-item'>
              <img src={tomatoIcon} alt="Tomatoes" className='w-[60px] h-[60px] md:w-[80px] md:h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-xl md:text-2xl'>Tomates</h4>
              <p className='text-[#555555] font-medium text-sm md:text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
            <li className='flex flex-col gap-2 md:gap-4 max-w-full md:max-w-[350px] feature-item'>
              <img src={freshIngredientsIcon} alt="Fresh Ingredients" className='w-[80px] h-[60px] md:w-[100px] md:h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-xl md:text-2xl'>Ingredientes Frescos</h4>
              <p className='text-[#555555] font-medium text-sm md:text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
            <li className='flex flex-col gap-2 md:gap-4 max-w-full md:max-w-[350px] md:mt-12 feature-item'>
              <img src={topChiefsIcon} alt="Top Chefs" className='w-[60px] h-[60px] md:w-[80px] md:h-[80px]' />
              <h4 className='text-[#2D2D2D] font-bold text-xl md:text-2xl'>Chefs de Elite</h4>
              <p className='text-[#555555] font-medium text-sm md:text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className='flex flex-col lg:flex-row gap-6 md:gap-10 mt-8 md:mt-10 justify-between'>
        <div className='max-w-full lg:max-w-[350px] flex self-center flex-col gap-2 md:gap-4'>
          <h3 id="second-title" className='text-2xl md:text-3xl lg:text-[50px] font-medium text-[#B72A23] uppercase text-center lg:text-left'>Pizza com sabor incrível</h3>
          <p className='text-[#555555] font-medium text-sm md:text-base text-center lg:text-left'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, dolor officia sapiente obcaecati hic aut cupiditate, nihil accusamus vero eligendi laboriosam beatae.</p>
        </div>

        <div className='flex flex-col md:flex-row gap-6 md:gap-10'>
          <div className='flex flex-col items-center gap-3 md:gap-4 pizza-item min-w-[280px]' id='pizza-pepperoni'>
            <img src={pizzaPepperoni} alt="Pizza Pepperoni" className='w-[280px] h-[260px] md:w-[320px] md:h-[300px]' id='pizza-pepperoni-img' />
            <h4 className='text-[#B72A23] font-bold text-xl md:text-2xl'>Pepperoni</h4>
            <p className='text-[#555555] font-medium text-sm md:text-base text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <div className='flex flex-col items-center gap-2 text-[#B72A23]'>
              <span className='font-bold text-lg md:text-xl'>$39.00</span>
              <button className='flex items-center gap-1 text-xs md:text-sm font-bold'>
                + Adicionar ao carrinho
              </button>
            </div>
          </div>
          <div className='flex flex-col items-center gap-3 md:gap-4 pizza-item min-w-[280px]' id='pizza-veggie'>
            <img src={pizzaVeggie} alt="Pizza Veggie" className='w-[280px] h-[260px] md:w-[320px] md:h-[300px]' id='pizza-veggie-img' />
            <h4 className='text-[#B72A23] font-bold text-xl md:text-2xl'>Vegetariana</h4>
            <p className='text-[#555555] font-medium text-sm md:text-base text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <div className='flex flex-col items-center gap-2 text-[#B72A23]'>
              <span className='font-bold text-lg md:text-xl'>$39.00</span>
              <button className='flex items-center gap-1 text-xs md:text-sm font-bold'>
                + Adicionar ao carrinho
              </button>
            </div>
          </div>
          <div className='flex flex-col items-center gap-3 md:gap-4 pizza-item min-w-[280px]' id='pizza-margherita'>
            <img src={pizzaMargherita} alt="Pizza Margherita" className='w-[280px] h-[260px] md:w-[320px] md:h-[300px]' id='pizza-margherita-img' />
            <h4 className='text-[#B72A23] font-bold text-xl md:text-2xl'>Margherita</h4>
            <p className='text-[#555555] font-medium text-sm md:text-base text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <div className='flex flex-col items-center gap-2 text-[#B72A23]'>
              <span className='font-bold text-lg md:text-xl'>$39.00</span>
              <button className='flex items-center gap-1 text-xs md:text-sm font-bold'>
                + Adicionar ao carrinho
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}