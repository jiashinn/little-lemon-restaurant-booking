"use client";

interface FoodCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  ingredients?: string;
  calories?: string;
}

export default function FoodCard({
  name,
  description,
  price,
  image,
  ingredients,
  calories,
}: FoodCardProps) {
  return (
    <div className="relative bg-white shadow-lg rounded-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
      {/* Food Image (taller) */}
      <img src={image} alt={name} className="w-full h-64 object-cover" />

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {ingredients && <p className="text-sm">{ingredients}</p>}
        {calories && <p className="text-sm mt-1">{calories}</p>}
      </div>

      {/* Food Info */}
      <div className="p-4 bg-white relative z-10">
        <h3 className="text-xl font-semibold text-gray-600">{name}</h3>
        <p className="text-gray-600 mt-1">{description}</p>
        <p className="text-[#f4ce14] font-bold mt-2">{price}</p>
      </div>
    </div>
  );
}
