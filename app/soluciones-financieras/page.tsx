'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import AccessibilityPanel from '@/components/accessibility-panel'
import { ArrowRight, Section } from 'lucide-react'

export default function SolucionesFinancieras() {
  const soluciones = [
    {
      image: "/Rediferidos.png",
      title: 'REDIFERIDOS',
      subtitle: 'Ajusta tus cuotas:',
      description: 'Reduce tu pago mensual para tener más dinero en el mes.'
    },
    {
      image: "/Prestamo.png",
      title: 'PRÉSTAMO PERSONAL',
      subtitle: 'Con tu cédula basta:',
      description: 'Tramítalo fácil, págalo fácil y disfruta plazos de hasta 60 meses.'
    },
    {
      image: "/Avance.png",
      title: 'AVANCES',
      subtitle: 'Efectivo rápido y fácil:',
      description: 'Retíralo y págalo a travésde tu recibo Enel.'
    },
    {
      image: "/Deudas.png",
      title: 'UNIFICACIÓN DE DEUDAS',
      subtitle: 'Simplifica tus finanzas:',
      description: 'Unifica deudas y paga cómodamente hasta en 48 meses.'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[url('/bg-cfc-tc.png')] bg-cover bg-center bg-repeat">
      <Header />
      <AccessibilityPanel />

      <main className="flex-1 w-full px-4 py-16">
        <div className="max-w-6xl mx-auto">
 <section className="py-12 px-8 flex justify-center">
        
              <img 
                src="/Targeta_de_ciudad.jpg" 
                alt="Family protected" 
                className="w-[95%] rounded-lg"
              />
           
        </section>          {/* GRID 4 CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-8 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#6D56BF]" />

            {soluciones.map((sol, index) => (
              <div key={index} className="p-4 md:pr-8 flex flex-col">
                
                <div className="flex items-start gap-4 mb-4">
                  {/* círculo con imagen */}
                  <div className="w-14 h-14 flex items-center justify-center overflow-hidden">
                    <img
                      src={sol.image}
                      alt={sol.title}
                      className="w-8 h-8 object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#6D56BF]">
                      {sol.title}
                    </h3>
                    <p className="text-sm font-semibold text-black">
                      {sol.subtitle}
                    </p>
                     <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {sol.description}
                </p>
                  </div>
                </div>

               

                <button className="inline-flex items-center gap-2 bg-[#6D56BF] hover:bg-purple-700 text-white px-6 py-2 rounded-full transition-colors font-semibold w-max">
                  Conoce más
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* SECCIÓN AMARILLA */}
          <div className=" p-12 text-center mb-12 mt-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#F29F05]">
              ¡Y así de fácil es salir de tus deudas!
            </h2>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}
