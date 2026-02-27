import React from 'react';

export default function MealDetails({ meal, onBack }) {
  if (!meal) return null;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md relative">
      {onBack && (
        <button
          onClick={onBack}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ← Barcha taomlar
        </button>
      )}
      <h2 className="text-2xl font-bold mb-4">{meal.strMeal}</h2>
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <p className="text-gray-700 mb-4">
        <span className="font-semibold">Kategoriya:</span> {meal.strCategory} |{' '}
        <span className="font-semibold">Mansub:</span> {meal.strArea}
      </p>
      <h3 className="text-xl font-semibold mb-2">Masalliqlar</h3>
      <ul className="list-disc list-inside mb-4">
        {ingredients.map((item, idx) => (
          <li key={idx}>
            {item.ingredient} - {item.measure}
          </li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">Tayyorlash</h3>
      <p className="text-gray-700 whitespace-pre-line">{meal.strInstructions}</p>
    </div>
  );
}