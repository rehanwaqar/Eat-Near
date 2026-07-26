import { useState } from "react";
import Filters from "./Filters";
import RestaurantList from "./RestaurantList";

function SideBar({setSelectedRestaurant,location}) {
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedCuisine, setSelectedCuisine] = useState("All");

  return (
    <div className="w-1/3 border-r p-5 h-screen overflow-y-auto">


      <div className="mb-5">
        <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          📍 {location}
        </span>

        <p className="text-sm text-gray-500 mt-2">12 places • 9 ranked</p>
      </div>


      <h1 className="text-3xl font-bold mb-2">Your top restaurants</h1>

      <p className="text-gray-500 text-sm mb-5">
        Ranked head-to-head, so your #3 really is better than your #4
      </p>
      <div className="flex gap-6 border-b mb-5">
        <button
          className="
          font-semibold
          pb-2
          border-b-2
          border-green-600
          "
        >
          Ranked
        </button>

        <button className="text-gray-500 pb-2">Want to try</button>
      </div>



      <Filters
        setSelectedRating={setSelectedRating}
        setSelectedCuisine={setSelectedCuisine}
      />

      <RestaurantList
        selectedRating={selectedRating}
        selectedCuisine={selectedCuisine}
        setSelectedRestaurant = {setSelectedRestaurant}
      />
    </div>
  );
}

export default SideBar;
