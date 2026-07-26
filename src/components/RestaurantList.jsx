import React from 'react'
import RestaurantCard from './RestaurantCard'
import restaurants from '../Data/restaurants';

function RestaurantList({ selectedRating,selectedCuisine,setSelectedRestaurant}) {
    const filteredRestaurants = restaurants.filter((restaurant) => {
      const ratingMatch = restaurant.rating >= selectedRating;

      const cuisineMatch =
        selectedCuisine === "All" || restaurant.cuisine === selectedCuisine;

      return ratingMatch && cuisineMatch;
    });
  return (
    <div className="p-4">
        {filteredRestaurants.map((restaurant)=>(
        <RestaurantCard key={restaurant.id} restaurant={restaurant} setSelectedRestaurant={setSelectedRestaurant} />
      ))}
    </div>
  );
}

export default RestaurantList