import React from "react";

type ColorType = "purple" | "blue" | "yellow" | "gray" | "green" | "red" | "gold" | "orange";

interface Item {
  id: string | number;
  image: string;
  title: string;
  description: string;
  color: ColorType;
  reverse?: boolean;
}

interface Props {
  items: Item[];
}

export default function CardAlternatingLayout({ items }: Props) {
const colorMap: Record<string, string> = {
  purple: "text-purple-600 bg-purple-100",
  blue: "text-[#0C6497] bg-[#0C6497]",
  yellow: "text-[#B68F45] bg-[#B68F45]",
  gray: "text-[#9F9D9A] bg-[#9F9D9A]",
  green: "text-[#2A8E41] bg-[#2A8E41",
  red: "text-[#60277C] bg-[#60277C]",
  gold:"text-[#C6A517] bg-[#C6A517]",
  orange:"text-[#C3A316] bg-[#C3A316]"
}

  return (
    <div className="space-y-16">
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`flex flex-col md:flex-row items-center justify-between gap-8 ${
            item.reverse ? "md:flex-row-reverse" : ""
          }`}
        >
          {/* IMAGEN */}
         <div className="w-full md:w-1/2 flex justify-center">
  <img
    src={item.image}
    alt={item.title}
    className="w-[260px] md:w-[320px] object-contain drop-shadow-md
      transition-transform duration-300 ease-out
      hover:-translate-y-2 hover:scale-105
    "
  />
</div>

          {/* TEXTO */}
          <div className="w-full md:w-1/2">
            <h3
              className={`text-3xl font-bold ${
                colorMap[item.color].split(" ")[0]
              }`}
            >
              {item.title}
            </h3>

            <p className="text-gray-700 mt-2">{item.description}</p>

            <a
              href="#"
              className="block mt-3 text-purple-600 underline font-semibold"
            >
              Ver más
            </a>

            <button
              className={`mt-4 px-6 py-2 rounded-md font-semibold text-white ${
                item.color === "purple"
                  ? "bg-purple-600 hover:bg-purple-700"
                  : item.color === "blue"
                  ? "bg-[#0C6497] hover:bg-[#0C6497]/50"
                  : item.color === "yellow"
                  ? "bg-[#B68F45] hover:bg-[#B68F45]/50"
                  : item.color === "gray"
                  ? "bg-[#9F9D9A] hover:bg[#9F9D9A]/50"
                  : item.color === "green"
                  ? "bg-[#2A8E41] hover:bg-green-700"
                  : item.color === "gold" 
                  ? " bg-[#C6A517] hover:bg-[#C6A517]/50": 
                  item.color === "orange"?" bg-[#C3A316] hover:bg-[#C3A316]/50": 
                   "bg-[#60277C] hover:bg-[#60277C]"
              }`}
            >
              Solicítala
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
