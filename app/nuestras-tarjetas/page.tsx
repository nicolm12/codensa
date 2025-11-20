'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import AccessibilityPanel from '@/components/accessibility-panel'
import CardAlternatingLayout from '@/components/CardAlternatingLayout'

export default function NuestrasTarjetas() {
  const tarjetas = [
    {
      id: 1,
      title: 'Tarjeta Privada',
      description: 'Recibe descuentos en tus compras, paga tu transporte público a una cuota y accede al Club Crédito Fácil CODENSA.',
      image: '/Figure (7).png',
      reverse: true,
      color: 'gold'
    },
    {
      id: 2,
      title: 'Tarjeta VISA Classic',
      description: 'Si ves el mismo producto que compraste en el último mes a menor valor, Visa te garantiza el mejor precio.',
      image: '/Moncerrate.png',
      reverse: false,
      color: 'blue'
    },
    {
      id: 3,
      title: 'Tarjeta Gold',
      description: 'Compras aseguradas por 6 meses en caso de robo o daño, solo por pagar con tu tarjeta Visa. ',
      image: '/Frame 18.png',
      reverse: true,
      color: 'yellow'
    },
    {
      id: 4,
      title: 'Tarjeta Platinum',
      description: 'Al viajar, el asegurado eres tú. En cualquier parte del mundo estarás protegido ante una emergencia médica.',
      image: '/platinum.png',
      reverse: false,
      color: 'gray'
    },
    {
      id: 5,
      title: 'Tarjeta Semilla',
      description: 'Para tu comodidad, puedes hacer compras desde 1 a 48 meses.',
      image: 'Tarjeta_semilla.png',
      reverse: true,
      color: 'green'
    },
    {
      id: 6,
      title: 'Tarjeta Amarilla',
      description: 'Difiere tus compras desde 1 hasta 48 cuotas, compra mercado cuando lo necesites. .',
      image: '/Tarjeta_amarilla.png',
      reverse: false,
      color: 'orange'
    },
     {
      id: 7,
      title: 'Tarjeta Mastercard',
      description: 'La misma tarjeta de siempre ahora con más beneficios, realiza compras en cualquier establecimiento a nivel nacional e internacional. ',
      image: '/Tarjeta_mastercard.png',
      reverse: true,
      color: 'red'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <AccessibilityPanel />
      
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Nuestras Tarjetas</h1>
        <p className="text-gray-600 mb-12">Elige la tarjeta que mejor se adapte a tus necesidades</p>
        
        <CardAlternatingLayout items={tarjetas} />
      </main>

      <Footer />
    </div>
  )
}
