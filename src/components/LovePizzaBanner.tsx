export function LovePizzaBanner() {
  return (
    <section className="bg-white">
      {/* Linha superior */}
      <div className="w-full h-[1px] bg-[#B72A23] mb-4"></div>
      
      {/* Texto do banner */}
      <div className="text-center overflow-hidden py-4">
        <p 
          className="text-[#B72A23] text-6xl font-bold italic whitespace-nowrap animate-marquee"
          style={{ fontFamily: '"Oleo Script", cursive' }}
        >
          LOVE PIZZA * WE LOVE FAST FOOD * WE LOVE PIZZA * WE LOVE FAST FOOD * WE LOVE PIZZA * WE LOVE FAST FOOD * WE LOVE PIZZA * WE LOVE FAST FOOD
        </p>
      </div>
      
      {/* Linha inferior */}
      <div className="w-full h-[1px] bg-[#B72A23] mt-4"></div>
    </section>
  )
}
