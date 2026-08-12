import React, { useEffect, useState } from "react";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";
import { Loader } from "lucide-react";

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);

  const meals = data?.meals || [];

  const visibleCards = 3;
  const [currentIndex, setCurrentIndex] = useState(0);

  // -------------------------
  // NEXT SLIDE
  // -------------------------
  const nextSlide = () => {
    setCurrentIndex((prev) => {
      if (prev >= meals.length - visibleCards) {
        return 0;
      }

      return prev + 1;
    });
  };

  // -------------------------
  // PREVIOUS SLIDE
  // -------------------------
  const prevSlide = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return Math.max(meals.length - visibleCards, 0);
      }

      return prev - 1;
    });
  };

  // -------------------------
  // AUTOPLAY
  // -------------------------
  useEffect(() => {
    if (meals.length <= visibleCards) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= meals.length - visibleCards) {
          return 0;
        }

        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [meals.length]);

  // -------------------------
  // LOADING
  // -------------------------
  if (loading)
    return (
      <div className="text-center p-8 text-gray-300">
        <Loader className="animate-spin inline-block mr-2 text-blue-400" />
        Loading {title}...
      </div>
    );

  // -------------------------
  // ERROR
  // -------------------------
  if (error) {
    return (
      <div className="text-red-500 p-5">
        Error: {error}
      </div>
    );
  }

  // -------------------------
  // EMPTY
  // -------------------------
  if (!meals.length) {
    return (
      <div className="text-white p-5">
        No recipes found.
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

      {/* SLIDER AREA */}
      <div className="relative w-[88%] mx-auto">

        {/* PREVIOUS BUTTON */}
        <button
          onClick={prevSlide}
          className="
            absolute
            -left-16
            top-1/2
            -translate-y-1/2
            z-20

            w-12
            h-12

            rounded-full

            bg-gray-900
            border-2
            border-blue-500

            text-white

            flex
            items-center
            justify-center

            shadow-lg
            shadow-blue-500/20

            hover:bg-blue-600
            hover:border-blue-400

            transition-all
            duration-300

            cursor-pointer
          "
        >
          <ChevronLeft size={28} />
        </button>

        {/* CARDS VIEWPORT */}
        <div className="overflow-hidden">

          {/* SLIDING TRACK */}
          <div
            className="
              flex
              transition-transform
              duration-700
              ease-in-out
            "
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCards)
                }%)`,
            }}
          >

            {meals.map((meal) => (
              <div
                key={meal.idMeal}
                className="
                  w-1/3
                  shrink-0
                  px-3
                "
              >
                <RecipeCard meal={meal} />
              </div>
            ))}

          </div>
        </div>

        {/* NEXT BUTTON */}
        <button
          onClick={nextSlide}
          className="
            absolute
            -right-16
            top-1/2
            -translate-y-1/2
            z-20

            w-12
            h-12

            rounded-full

            bg-blue-600
            border-2
            border-blue-500

            text-white

            flex
            items-center
            justify-center

            shadow-lg
            shadow-blue-500/30

            hover:bg-blue-700
            hover:border-blue-400

            transition-all
            duration-300

            cursor-pointer
          "
        >
          <ChevronRight size={28} />
        </button>

      </div>

      {/* DOTS */}
      <div className="flex justify-center gap-3 mt-8">

        {Array.from({
          length: Math.max(meals.length - visibleCards + 1, 1),
        }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`
              w-3
              h-3
              rounded-full
              transition-all
              duration-300

              ${currentIndex === index
                ? "bg-blue-500 scale-125"
                : "bg-gray-600 hover:bg-gray-400"
              }
            `}
          />
        ))}

      </div>

    </section>
  );
};

export default RecipeSlider;