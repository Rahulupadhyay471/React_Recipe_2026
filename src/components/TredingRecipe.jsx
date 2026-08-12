import React, { useEffect, useState } from "react";
import { useFetch } from "./useFetch";
import { Link } from "react-router-dom";
import { Clock, Loader } from "lucide-react";

const TrendingSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);

  const meals = data?.meals || [];

  const visibleCards = 6;
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatic slide
  useEffect(() => {
    if (meals.length <= visibleCards) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= meals.length - visibleCards) {
          return 0;
        }

        return prev + 1;
      });
    }, 3000); // 3 second pause

    return () => clearInterval(interval);
  }, [meals.length]);

  // Loading
  if (loading) {
    return (
      <div className="text-center p-8 text-gray-300">
        <Loader className="animate-spin inline-block mr-2 text-blue-400" />
        Loading {title}...
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="text-center p-8 text-red-400">
        Error: {error}
      </div>
    );
  }

  return (
    <section className="mt-2 mx-auto">

      {/* TITLE */}
      <h2
        className="
          text-3xl
          font-extrabold
          text-gray-100
          mb-6
          tracking-tight
          border-l-4
          border-yellow-400
          pl-4
          flex
          items-center
        "
      >
        <Clock className="w-6 h-6 mr-3 text-blue-500" />
        {title}
      </h2>

      {/* SLIDER */}
      <div className="w-[95%] mx-auto overflow-hidden">

        {/* TRACK */}
        <div
          className="
            flex
            transition-transform
            duration-700
            ease-in-out
          "
          style={{
            transform: `translateX(-${
              currentIndex * (100 / visibleCards)
            }%)`,
          }}
        >
          {meals.map((meal) => (
            <div
              key={meal.idMeal}
              className="w-1/6 shrink-0 px-2"
            >
              <Link to={`/recipe/${meal.idMeal}`}>

                <div
                  className="
                    relative
                    bg-gray-900
                    rounded-xl
                    overflow-hidden
                    group
                    cursor-pointer

                    border
                    border-gray-800

                    shadow-xl
                    shadow-black/50

                    hover:shadow-blue-600/50

                    transition-all
                    duration-500
                  "
                >

                  {/* Hover border */}
                  <div
                    className="
                      absolute
                      inset-0
                      rounded-xl
                      border-2
                      border-transparent
                      group-hover:border-blue-500/80
                      transition
                      duration-500
                      pointer-events-none
                    "
                  />

                  {/* Image */}
                  <div className="flex justify-center items-center p-3">
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="
                        h-30
                        w-30
                        object-cover
                        rounded-xl
                        border
                        border-yellow-400
                        transition-transform
                        duration-500
                        group-hover:scale-105
                      "
                    />
                  </div>

                </div>

              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrendingSlider;