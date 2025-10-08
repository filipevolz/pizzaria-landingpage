interface LovePizzaBannerProps {
  theme?: 'white' | 'red';
}

export function LovePizzaBanner({ theme = 'white' }: LovePizzaBannerProps) {
  return (
    <section className={`bg-[${theme === 'white' ? 'fff' : '#B72A23'}]`}>
      {/* Linha superior */}
      <div className={`w-full h-[1px] bg-[${theme === 'white' ? '#B72A23' : '#fff'}] mb-4`}></div>
      
      {/* Texto do banner */}
      <div className="text-center overflow-hidden py-4">
        <p 
          className={`text-[${theme === 'white' ? '#B72A23' : '#fff'}] text-6xl font-bold italic whitespace-nowrap animate-marquee`}
          style={{ fontFamily: '"Oleo Script", cursive' }}
        >
          AMAMOS PIZZA * AMAMOS FAST FOOD * AMAMOS PIZZA * AMAMOS FAST FOOD * AMAMOS PIZZA * AMAMOS FAST FOOD * AMAMOS PIZZA * AMAMOS FAST FOOD
        </p>
      </div>
      
      {/* Linha inferior */}
      <div className={`w-full h-[1px] bg-[${theme === 'white' ? '#B72A23' : '#fff'}] mt-4`}></div>
    </section>
  )
}
