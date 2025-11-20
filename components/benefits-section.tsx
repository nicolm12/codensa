import { JSX } from "react"

interface Benefit {
  title: string
  icon: JSX.Element
}

interface BenefitsSectionProps {
  benefits: Benefit[]
}

export default function BenefitsSection({ benefits }: BenefitsSectionProps) {
  return (
    <section className="bg-[#2745F2] text-white rounded-lg p-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            
            {/* Círculo amarillo con el ícono */}
            <div 
  className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mb-4 
             transition-transform duration-300 hover:scale-110">
  <div className="w-10 h-10 text-blue-900">
    {benefit.icon}
  </div>
</div>

            {/* Texto */}
            <p className="text-sm font-semibold">{benefit.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
