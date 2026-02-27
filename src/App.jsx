import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import MealDetails from './MealDetails';
import MealGrid from './MealGrid';
import { getMealsByCategory, getMealDetails } from './api';

function App() {
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [initialMeals, setInitialMeals] = useState([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchInitialMeals = async () => {
      setLoading(true);
      const categories = ['Beef', 'Chicken', 'Seafood', 'Dessert'];
      const promises = categories.map(cat => getMealsByCategory(cat));
      const results = await Promise.all(promises);
      // Barcha taomlarni birlashtirish va takrorlanuvchilarni olib tashlash
      const allMeals = results.flat();
      const uniqueMeals = Array.from(new Map(allMeals.map(m => [m.idMeal, m])).values());
      setInitialMeals(uniqueMeals);
      setLoading(false);
    };
    fetchInitialMeals();
  }, []);

  const handleSelectMeal = async (meal) => {

    if (meal.strInstructions) {
      setSelectedMeal(meal);
    } else {
      const fullMeal = await getMealDetails(meal.idMeal);
      setSelectedMeal(fullMeal);
    }
  };

  const handleBack = () => {
    setSelectedMeal(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Taomlar</h1>
      <SearchBar onSelectMeal={handleSelectMeal} />

      {selectedMeal ? (
        <MealDetails meal={selectedMeal} onBack={handleBack} />
      ) : (
        <>
          {loading ? (
            <p className="text-center mt-8">Yuklanmoqda...</p>
          ) : (
            <MealGrid meals={initialMeals} onSelectMeal={handleSelectMeal} />
          )}
        </>
      )}
    </div>
  );
}

export default App;