import { useState } from "react";

export default function Card({
  item: { id, title, description, colors, price, discountPercent, image },
  index,
}) {
  const [selectedColor, setSelectedColor] = useState(colors[0] || null);

  return (
    <div className="relative bg-white border-2 border-primary/70 rounded-[10px] overflow-hidden p-2.75 inline-flex gap-4.75 flex-col desktop:flex-row desktop:basis-[calc(50%-15px)]">
      {discountPercent > 0 && (
        <span className="absolute top-2.75 left-2.75 bg-primary text-white px-1.5 py-0.5 rounded-[10px] text-[12px]">
          Save {parseInt(discountPercent)}%
        </span>
      )}

      <div className="flex justify-center items-center">
        <img src={image} alt={title} className="w-full max-w-25" />
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex-1">
          <p className="text-[16px] font-semibold text-black tracking-[0.6px] mb-2">
            {title}
          </p>
          <p className="text-[#1F1F1FBF] text-[12px]/[130%] mb-2.5 tracking-[0.6px]">
            {description}{" "}
            <a href={`#${id}`} className="text-[#0000EE] underline capitalize">
              learn more
            </a>
          </p>

          <div className="flex gap-1.5 mb-2.5">
            {colors.length > 1 &&
              colors.map((color) => (
                <button
                  key={color}
                  className={`px-1.25 py-px border-[0.5px] border-[#ccc] rounded-xs flex items-center cursor-pointer duration-200
                    ${selectedColor === color ? "border-[#0AA288]! bg-[#1DF0BB0A]" : ""}`}
                  onClick={() => setSelectedColor(color)}
                >
                  <img
                    src={`${image.split("/").slice(0, -2).join("/")}/${index + 1}/${color}.png`}
                    alt={title}
                    className="max-w-7 w-full h-full object-cover"
                  />
                  <span className="text-[10px] text-black tracking-[0.6px] inline-block capitalize">
                    {color}
                  </span>
                </button>
              ))}
          </div>
        </div>

        <div className="flex justify-between items-center gap-2.5">
          <div className="text-[#575757] flex items-center gap-1.5">
            <button className="rounded-sm w-5 h-5 bg-gray-50 inline-flex justify-center items-center cursor-pointer">
              -
            </button>
            <span className="text-black">1</span>
            <button className="rounded-sm w-5 h-5 bg-gray-50 inline-flex justify-center items-center cursor-pointer">
              +
            </button>
          </div>
          <p className="flex desktop:flex-col gap-0.75 items-center  font-[16px] tracking-[0.6px]">
            {discountPercent > 0 && (
              <span className="text-[#D8392B] line-through decoration-1">
                ${price.toFixed(2)}
              </span>
            )}
            <span className="text-[#575757]">
              ${(price - (price * discountPercent) / 100).toFixed(2)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
