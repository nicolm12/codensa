'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import AccessibilityPanel from '@/components/accessibility-panel'
import { Circle } from 'lucide-react'
import FeatureGrid from '@/components/feature-grid'

export default function SegurosVoluntarios() {
  const seguros = [
    {
      title: 'SEGURO DE DESEMPLEO',
      description:'',
      image: '/Figure (1).png'
    },
    {
      description:'',
      title: 'SEGURO DE INCAPACIDAD',
      image: '/Figure (2).png'
    },
    {
      description:'',
      title: 'SEGURO DE FRAUDE',
      image: '/Figure (3).png'
    },
    {
      description:'',
      title: 'SEGURO DE MASCOTAS',
      image: '/Figure (4).png'
    },
    {
     description:'',
      title: 'SEGURO DE MOVILIDAD',
      image: '/Figure (5).png'
    },
    {
      description:'',
      title: 'SEGURO DE MOVILIDAD + MASCOTA',
      image: '/Figure (6).png'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col  bg-[url('/bg-cfc-tc.png')] bg-cover bg-center bg-repeat">
      <Header />
      <AccessibilityPanel />
      
      <main className="flex-1">
        <section className="py-12 px-8 flex justify-center">
        
              <img 
                src="/Seguro_voluntario.png" 
                alt="Family protected" 
                className="w-[95%] rounded-lg"
              />
           
        </section>

        <section className="flex flex-col items-center">
          <div className="max-w-6xl mx-auto">
            <div className="bg-[#2745F2] rounded-lg p-8 mb-8 flex flex-row gap-4 justify-between items-center">
              <img 
                src="/leer.png" 
                alt="atencion" 
                className="w-[90px] h-[76px] rounded-lg"
              />
              <p className="text-[20px] text-white">
                Si ya tienes tu tarjeta Crédito Fácil CODENSA, cuentas con la posibilidad de
adquirir nuestros seguros fácilmente. Tenemos uno para cada necesidad, te
invitamos a que los conozcas. Recuerda que, por tener un seguro voluntario con
nosotros, tendrás gratis todo un portal que te ayudará a conseguir empleo, mejorar
tu hoja de vida, consultar tu historial crediticio, entre otros beneficios.
              </p>
            </div>
            <p>Además, al tener un seguro voluntario, accedes sin costo a un portal exclusivo que te ayuda a:</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
<div className="w-3 h-3 bg-[#6D56BF] rounded-full mt-2 flex-shrink-0"></div>                <p>Conseguir empleo</p>
              </div>
              <div className="flex items-center  gap-3">
<div className="w-3 h-3 bg-[#6D56BF] rounded-full mt-2 flex-shrink-0"></div>                <p>Mejorar tu hoja de vida</p>
              </div>
              <div className="flex items-center gap-3">
<div className="w-3 h-3 bg-[#6D56BF] rounded-full mt-2 flex-shrink-0"></div>                <p>Consultar tu historial crediticio</p>
              </div>
            </div>
          </div>
          <p className='font-bold text-2xl text-[#F29F05] mt-4'>Y mucho más Protege lo que te importa, mientras impulsas tu futuro</p>
        </section>

        <section className="max-w-6xl mx-auto w-full px-4 py-12">
                <FeatureGrid items={seguros} />
        </section>

        <section className="py-12 px-4 max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-black mb-6">¿Cómo solicitar tu seguro?</h3>
          <p className="text-gray-700 mb-6">
            Acércate a cualquier punto de atención de Crédito Fácil CODENSA, y realiza la solicitud. Consulta tu punto de atención más cercano. Consulta el punto de atención más cercano a tu domicilio.
          </p>

          <h3 className="text-2xl font-bold text-black mb-6">Familiarízate con:</h3>
          <div className="space-y-3 mb-12">
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-[#6D56BF] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Póliza: es el documento con el que se formaliza tu contrato del seguro.</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-[#6D56BF] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Prima: es el pago mensual que debes hacer a la compañía de seguros y que será descontado de tu tarjeta Crédito Fácil CODENSA.  </p>
            </div>
             <div className="flex items-start gap-3">
              <div className="w-3 h-3 bg-[#6D56BF] rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700">Siniestro: se dice que se ha producido un siniestro cuando se presenta alguno de los hechos asegurados que se contemplan en tu póliza de seguro.</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            ®Marca registrada de The Bank of Nova Scotia, utilizada bajo licencia. Scotiabank Colpatria, Establecimiento Bancario. BNP Paribas Cardif asume exclusivamente la responsabilidad del cumplimiento de las obligaciones relacionadas con el contrato de seguro frente al cliente, así como de la operación y servicios adicionales ofrecidos a través de la plataforma digital de los ecosistemas de servicios. Scotiabank Colpatria S.A. no actúa ni como intermediario de seguros, ni como compañía aseguradora. El cumplimiento del contrato de seguros es responsabilidad directa de la compañía aseguradora, quien emite la póliza. 1. Exclusiones: renuncia o despido con justa causa de vencimiento del contrato a término indefinido. 2. Exclusiones: Cáncer de piel no melanoma, insuficiencia cardíaca, lesión traumática al miocardio.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
