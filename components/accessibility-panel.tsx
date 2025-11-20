'use client'

import { Palette, AArrowDown, AArrowUpIcon, LucideFileQuestion } from 'lucide-react'
import { useState } from 'react'

export default function AccessibilityPanel() {
  const [isExpanded, setIsExpanded] = useState(false)

  const accessibilityOptions = [
    {
      icon: Palette,
      label: 'Contraste',
      description: 'Aumentar contraste'
    },
    {
      icon: AArrowUpIcon,
      label: 'Aumentar letra',
      description: 'Aumentar letra'
    },
    {
      icon: AArrowDown,
      label: 'Disminuir letra',
      description: 'Disminuir letra'
    },
    {
      icon: LucideFileQuestion,
      label: 'Contacto',
      description: 'Números de contacto'
    }
  ]

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-50">
      {accessibilityOptions.map((option, index) => {
        const IconComponent = option.icon
        return (
          <button
            key={index}
            className="w-12 h-12 rounded-full bg-gradient-to-b from-[#FFA500] to-[#FF8C00] text-white flex items-center justify-center hover:shadow-lg transition-all hover:scale-110 cursor-pointer"
            title={option.description}
            aria-label={option.description}
          >
            <IconComponent size={24} />
          </button>
        )
      })}
    </div>
  )
}
