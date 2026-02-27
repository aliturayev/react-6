import React from 'react';

export default function MealGrid({ meals, onSelectMeal }) {
  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-2xl font-bold mb-4">Barcha taomlar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {meals.map(meal => (
          <div
            key={meal.idMeal}
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition"
            onClick={() => onSelectMeal(meal)}
          >
            <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{meal.strMeal}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}