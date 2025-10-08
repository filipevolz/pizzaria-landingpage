import { Calendar, Clock, User } from "lucide-react";
import crownIcon from '../assets/crown-icon.png';
import arrowSwirl from '../assets/arrow-swirl.png';

export function SchedulingSection() {
  return (
    <section className="bg-[#B72A23] py-8 px-4 relative">
      {/* Decorative Arrow Swirl */}
      <img 
        src={arrowSwirl} 
        alt="Arrow swirl decoration" 
        className="absolute top-4 left-60 w-16 h-16 opacity-80"
      />

      {/* Decorative Crown Icon */}
      <img 
        src={crownIcon} 
        alt="Crown decoration" 
        className="absolute bottom-4 right-60 w-20 h-20 opacity-80"
      />
      
      {/* Main Booking Container */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl p-8 flex items-center justify-between gap-8">
          
          {/* Date Input */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#B72A23]" />
              <label className="text-[#B72A23] font-bold text-sm uppercase tracking-wide">
                Data
              </label>
            </div>
            <input 
              type="text" 
              defaultValue="Seg, 20 Jun 2022"
              className="text-gray-600 text-base border-b border-gray-300 pb-1 bg-transparent focus:outline-none focus:border-[#B72A23] transition-colors"
            />
          </div>

          {/* Time Input */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#B72A23]" />
              <label className="text-[#B72A23] font-bold text-sm uppercase tracking-wide">
                Horário
              </label>
            </div>
            <input 
              type="text" 
              defaultValue="7:00 PM"
              className="text-gray-600 text-base border-b border-gray-300 pb-1 bg-transparent focus:outline-none focus:border-[#B72A23] transition-colors"
            />
          </div>

          {/* Guests Input */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-[#B72A23]" />
              <label className="text-[#B72A23] font-bold text-sm uppercase tracking-wide">
                Convidados
              </label>
            </div>
            <input 
              type="text" 
              defaultValue="1 Adulto"
              className="text-gray-600 text-base border-b border-gray-300 pb-1 bg-transparent focus:outline-none focus:border-[#B72A23] transition-colors"
            />
          </div>

          {/* Book Now Button */}
          <button className="bg-[#B72A23] hover:bg-[#A01F1A] text-white font-bold py-4 px-8 rounded-xl uppercase tracking-wide transition-colors duration-300 whitespace-nowrap">
            Reservar Agora
          </button>
        </div>
      </div>
    </section>
  )
}