'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="relative z-50 px-4 py-4">
      <div className="flex justify-end max-w-6xl mx-auto mb-2">
        <div className="flex items-center gap-2 bg-[#F2E205]/25 rounded-lg px-3 py-2">
          <input
            type="text"
            placeholder="¿Qué deseas buscar?"
            className=" text-black text-sm placeholder-gray-300 outline-none w-40"
          />
          <span className="text-black"> <img 
              src="/iconSearch.svg"
              alt="Logo"
              className="w-[20px] h-auto"
            /></span>
        </div>
      </div>
      <div className="w-[95%] mx-auto bg-[#2745F2] text-white rounded-xl shadow-lg px-6 py-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <img 
              src="/1921.svg"
              alt="Logo"
              className="w-[244px] h-auto"
            />
          </Link>

          {/* Navegación */}
          <nav className="flex items-center gap-8">

            <button className="font-semibold text-[#F2E205] hover:text-[#F29F05] transition-colors">
              Préstamo Personal
            </button>

            <div className="relative group">
              <button className="flex items-center text-[#F2E205] gap-1 font-semibold hover:text-[#F29F05] transition-colors">
                Seguros
                <ChevronDown size={14} />
              </button>

              {/* Dropdown */}
              <div className="absolute left-0 mt-0 w-48 text-white bg-[#F2E205] rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <Link href="/seguros-voluntarios" className="block px-4 py-3 hover:bg-[#F29F05] rounded-t-md">
                  Seguros Voluntarios
                </Link>
                <button className="w-full text-left px-4 py-3  hover:bg-[#F29F05] ">
                  Seguro Vida
                </button>
              </div>
            </div>

            <button className="font-semibold text-[#F2E205] hover:text-[#F29F05] transition-colors">
              Conoce tu factura
            </button>

            <div className="relative group">
              <button className="flex items-center text-[#F2E205] gap-1 font-semibold hover:text-[#F29F05] transition-colors">
                Tarjeta de la ciudad
                <ChevronDown size={14} />
              </button>

              {/* Dropdown */}
              <div className="absolute left-0 mt-0 w-52 bg-[#F2E205] text-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <Link href="/soluciones-financieras" className="block px-4 py-3  hover:bg-[#F29F05] ">
                  Soluciones Financieras
                </Link>
                <Link href="/nuestras-tarjetas" className="block px-4 py-3  hover:bg-[#F29F05] ">
                  Nuestras Tarjetas
                </Link>
                <button className="w-full text-left px-4 py-3  hover:bg-[#F29F05]  rounded-b-md">
                  Beneficios
                </button>
              </div>
            </div>

          </nav>
        </div>
      </div>
    </header>
  )
}
