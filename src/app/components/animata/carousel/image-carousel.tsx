import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
interface ICarouselItem {
  index: number;
  title: string;
  image: string;
}
interface IImageCarouselProps {
  items: ICarouselItem[];
}

const transform = (index: number, numOfItems: number) => {
  if (numOfItems <= 1 || index === 1) {
    return "translateX(-50%) scale(1.1)";
  } else if (index === 0) {
    return "translateX(-150%) rotate(-20deg)";
  } else {
    return "translateX(50%) rotate(20deg)";
  }
};

export default function ImageCarousel({
  items: initialItems,
}: IImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(1);
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % initialItems.length);
  };
  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + initialItems.length) % initialItems.length
    );
  };
  let visibleIndices =
    initialItems.length > 1
      ? [
          (currentIndex - 1 + initialItems.length) % initialItems.length,
          currentIndex,
          (currentIndex + 1) % initialItems.length,
        ]
      : [0, 0, 0];

  const visibleItems = visibleIndices.map((index) => {
    return initialItems[index];
  });

  return (
    <div className="carousel-container relative h-[500px] w-[600px] overflow-hidden rounded-2xl bg-white p-2">
      {initialItems.length > 1 && (
        <>
          <div
            onClick={handlePrev}
            className="navigation-item-left absolute left-0 top-[50%] z-20 flex h-10 w-10 translate-y-[-50%] cursor-pointer items-center justify-center rounded-lg bg-gray-400 bg-opacity-40 bg-clip-padding backdrop-blur-sm backdrop-filter"
          >
            <ChevronLeft className="text-gray-800" />
          </div>
          <div
            onClick={handleNext}
            className="navigation-item-right absolute right-0 top-[50%] z-20 flex h-10 w-10 translate-y-[-50%] cursor-pointer items-center justify-center rounded-lg bg-gray-300 bg-opacity-40 bg-clip-padding backdrop-blur-sm backdrop-filter"
          >
            <ChevronRight className="text-gray-800" />
          </div>
        </>
      )}
      {visibleItems.map((item, index) => (
        <div
          key={item.index}
          className={
            "absolute left-[50%] top-[20%] z-10 h-[250px] w-[200px] animate-fadeIn rounded-xl bg-gray-500"
          }
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: "cover",
            transform: transform(index, initialItems.length),
            transition: "transform 0.5s ease, filter 0.5s ease",
            filter: index === 1 ? "none" : "blur(4px)",
            zIndex: index === 1 ? 3 : 1,
          }}
        ></div>
      ))}
    </div>
  );
}
