import { Calendar, Clock, User } from "lucide-react";
import crownIcon from '../assets/crown-icon.png';
import arrowSwirl from '../assets/arrow-swirl.png';

export function SchedulingSection() {
  return (
    <section className="bg-[#B72A23] py-6 md:py-8 px-4 relative">
      {/* Decorative Arrow Swirl */}
      <img 
        src={arrowSwirl} 
        alt="Arrow swirl decoration" 
        className="absolute top-4 left-60 w-16 h-16 opacity-80 hidden lg:block"
      />

      {/* Decorative Crown Icon */}
      <img 
        src={crownIcon} 
        alt="Crown decoration" 
        className="absolute bottom-4 right-60 w-20 h-20 opacity-80 hidden lg:block"
      />
      
      {/* Main Booking Container */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 md:gap-8">
          
          {/* Date Input */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 md:w-5 md:h-5 text-[#B72A23]" />
              <label className="text-[#B72A23] font-bold text-xs md:text-sm uppercase tracking-wide">
                Data
              </label>
            </div>
            <input 
              type="text" 
              defaultValue="Seg, 20 Jun 2022"
              className="text-gray-600 text-sm md:text-base border-b border-gray-300 pb-1 bg-transparent focus:outline-none focus:border-[#B72A23] transition-colors"
            />
          </div>

          {/* Time Input */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 md:w-5 md:h-5 text-[#B72A23]" />
              <label className="text-[#B72A23] font-bold text-xs md:text-sm uppercase tracking-wide">
                Horário
              </label>
            </div>
            <input 
              type="text" 
              defaultValue="7:00 PM"
              className="text-gray-600 text-sm md:text-base border-b border-gray-300 pb-1 bg-transparent focus:outline-none focus:border-[#B72A23] transition-colors"
            />
          </div>

          {/* Guests Input */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 md:w-5 md:h-5 text-[#B72A23]" />
              <label className="text-[#B72A23] font-bold text-xs md:text-sm uppercase tracking-wide">
                Convidados
              </label>
            </div>
            <input 
              type="text" 
              defaultValue="1 Adulto"
              className="text-gray-600 text-sm md:text-base border-b border-gray-300 pb-1 bg-transparent focus:outline-none focus:border-[#B72A23] transition-colors"
            />
          </div>

          {/* Book Now Button */}
          <button className="bg-[#B72A23] hover:bg-[#A01F1A] text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl uppercase tracking-wide transition-colors duration-300 whitespace-nowrap text-sm md:text-base">
            Reservar Agora
          </button>
        </div>
      </div>
    </section>
  )
}