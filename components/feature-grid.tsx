interface FeatureItem {
  title: string
  description: string
  image: string
}

interface FeatureGridProps {
  items: FeatureItem[]
}

export default function FeatureGrid({ items }: FeatureGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="
            bg-white rounded-xl shadow-md overflow-hidden p-4
            transition-transform transform w-[343px] h-[444px] hover:scale-[1.02] hover:shadow-xl
          "
        >

          {/* Imagen */}
          <div className=" rounded-xl w-full h-[70%] overflow-hidden">
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Contenido */}
          <div className="p-5 flex flex-col gap-3">
            <h3 className="text-lg font-bold text-[#6D56BF]">
              {item.title}
            </h3>

            <p className="text-sm text-black leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
