import React from "react";

function Filters({ setSelectedRating, setSelectedCuisine }) {
  const cuisines = ["All", "Pizza", "Fries", "Coffee", "Burgers", "Sandwich"];

  return (
    <div
      className="
      border
      rounded-lg
      p-4
      mb-4
      bg-white
      dark:bg-gray-900
      dark:border-gray-700
      "
    >
      <h2
        className="
        text-xl
        font-bold
        mb-4
        text-black
        dark:text-white
        "
      >
        Filters
      </h2>

      <h3
        className="
        font-semibold
        mb-2
        text-black
        dark:text-gray-200
        "
      >
        Rating
      </h3>

      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setSelectedRating(5)}
          className="
          border
          px-3
          py-1
          rounded-full
          dark:border-gray-600
          "
        >
          ⭐⭐⭐⭐⭐
        </button>

        <button
          onClick={() => setSelectedRating(4)}
          className="
          border
          px-3
          py-1
          rounded-full
          dark:border-gray-600
          "
        >
          ⭐⭐⭐⭐☆
        </button>

        <button
          onClick={() => setSelectedRating(0)}
          className="
          border
          px-3
          py-1
          rounded-full
          text-gray-700
          dark:text-gray-200
          dark:border-gray-600
          "
        >
          All
        </button>
      </div>

      <h3
        className="
        font-semibold
        mb-2
        text-black
        dark:text-gray-200
        "
      >
        Cuisine
      </h3>

      <div className="flex flex-wrap gap-2">
        {cuisines.map((cuisine) => (
          <button
            key={cuisine}
            onClick={() => setSelectedCuisine(cuisine)}
            className="
            border
            px-5
            py-2
            rounded-full
            font-medium

            text-gray-700
            dark:text-gray-200

            dark:border-gray-600

            hover:bg-emerald-500
            hover:text-white

            dark:hover:bg-emerald-600

            transition
            "
          >
            {cuisine}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filters;
