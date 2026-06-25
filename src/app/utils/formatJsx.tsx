import { StarHalfCustom } from "@/app/_shared";
import { Star } from "lucide-react";

export const formatStars = (rating: number) => {
  const stars: JSX.Element[] = [];

  for (let i = 0; i < 5; i++) {
    if (i < rating) {
      if (rating - i >= 0.5 && rating - i < 1)
        stars.push(
          <StarHalfCustom key={i} className="fill-yellow-300 text-yellow-500" />
        );
      else
        stars.push(
          <Star key={i} className="fill-yellow-300 text-yellow-500" />
        );
    } else stars.push(<Star key={i} className="text-yellow-500" />);
  }

  return stars;
};
