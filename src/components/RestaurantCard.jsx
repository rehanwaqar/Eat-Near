import React from "react";

function RestaurantCard({ restaurant, setSelectedRestaurant }) {
  return (
    <div
      onClick={() => setSelectedRestaurant(restaurant)}
      className="
        flex
        items-center
        gap-4
        border
        rounded-lg
        p-4
        mb-3
        cursor-pointer
        hover:shadow-md
        transition
      "
    >
      <div className="text-2xl font-bold">#{restaurant.id}</div>

      <img
        src={restaurant.image}
        alt={restaurant.name}
        className="w-16 h-16 rounded-lg object-cover"
      />

      <div>
        <h2 className="text-lg font-bold">{restaurant.name}</h2>

        <p className="text-sm text-gray-600">{restaurant.cuisine}</p>

        <p className="text-sm text-gray-600">📍 {restaurant.location}</p>

        <p>⭐ {restaurant.rating}</p>
      </div>
    </div>
  );
}

export default RestaurantCard;
