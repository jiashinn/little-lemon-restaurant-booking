"use client";

import FoodCard from "./FoodCard";

const foods = [
  {
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella, basil",
    price: "$12",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ingredients: "Tomato, Mozzarella, Basil",
    calories: "250 kcal",
  },
  {
    name: "Spaghetti Carbonara",
    description: "Classic Italian pasta with pancetta",
    price: "$14",
    image:
      "https://images.unsplash.com/photo-1574885014162-92e4f12928db?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ingredients: "Pasta, Egg, Pancetta, Parmesan",
    calories: "400 kcal",
  },
  {
    name: "Caesar Salad",
    description: "Crisp romaine lettuce with creamy dressing",
    price: "$10",
    image:
      "https://plus.unsplash.com/premium_photo-1701699252320-d61a51bdb0aa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ingredients: "Lettuce, Croutons, Parmesan, Dressing",
    calories: "180 kcal",
  },
  {
    name: "Tiramisu",
    description: "Recommended coffee-flavored Italian dessert",
    price: "$8",
    image:
      "https://images.unsplash.com/photo-1698688334089-c68105801d02?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    ingredients: "Mascarpone, Coffee, Cocoa, Ladyfingers",
    calories: "350 kcal",
  },
];

export default function FoodGrid() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-[#495e57]">
      <h2 className="text-3xl font-bold mb-8 text-center text-white">
        Our Menu
      </h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {foods.map((food, index) => (
          <FoodCard key={index} {...food} />
        ))}
      </div>
    </div>
  );
}
