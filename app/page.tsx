'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import AccessibilityPanel from '@/components/accessibility-panel'
import Carousel from '@/components/carousel'
import FeatureGrid from '@/components/feature-grid'
import BenefitsSection from '@/components/benefits-section'

export default function Home() {
  const carouselImages = [
    '/Rectangle 13.png',
    '/Rectangle 14.png',
    '/Rectangle 15.png',
  ]

  const features = [
    {
      title: 'CONSULTA TU CUPO',
      description: 'Consulta tu cupo disponible de avances y compras',
      image: '/Figure1.png'
    },
    {
      title: 'ACTUALIZA TUS DATOS',
      description: 'Entérate de los beneficios y promociones que tenemos para ti actualizando tus datos.',
      image: '/Figure2.png'
    },
    {
      title: '¿NECESITA EFECTIVO?',
      description: 'Activa tu clave en nuestros puntos de atención y haz tus avances en Cajeros Colpatria.',
      image: '/Figure.png'
    },
    {
      title: 'REFERIDOS',
      description: 'Reduce el pago mensual de tu tarjeta cambiando el plazo de tu deuda hasta en 48 meses.',
      image: '/Figure3.png'
    },
    {
      title: 'COMPRA DE CARTERA',
      description: 'Trae las deudas que tengas con otras entidades, paga menos facturas y ahorra en intereses!',
      image: '/Figure4.png'
    },
    {
      title: 'TE ACOMPAÑAMOS EN TU VIAJE',
      description: 'Te fiamos tus pasajes de Transmilenio y SITP con tu tarjeta.',
      image: '/Figure5.png'
    }
  ]

  const benefits = [
  {
    title: "Reconocimiento de seguridad",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    )
  },
  {
    title: "Educación Financiera",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    )
  },
  {
    title: "Defensoría",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
    )
  },
  {
    title: "Superintendencia",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    )
  }
]


  return (
    <div className="min-h-screen flex flex-col bg-[url('/bg-cfc-tc.png')] bg-cover bg-center bg-repeat">
      <Header />
      {/* Accessibility Panel */}
      <AccessibilityPanel />
      
      {/* Carousel Section */}
      <section className="max-w-6xl mx-auto w-full px-4 py-8">
        <Carousel images={carouselImages} />
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto w-full px-4 py-12">
        <FeatureGrid items={features} />
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto w-full px-4 py-12">
        <BenefitsSection benefits={benefits} />
      </section>

      <Footer />
    </div>
  )
}
