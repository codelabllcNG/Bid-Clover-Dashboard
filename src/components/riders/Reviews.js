import React from "react";
import ReviewCard from "./ReviewCard";
import { FaStar } from "react-icons/fa";
import { Rating } from "flowbite-react";

const Reviews = () => {
  return (
    <div>
      <div>
        <section className="flex gap-2">
          <h2 className="text-[5rem] font-bold">4.5</h2>
          <div className="flex flex-col my-auto mx-2">
            <span>400 reviews</span>
            <div class="flex gap-1 text-orange-300">
              <FaStar color="#F2C94C" />
              <FaStar color="#F2C94C" />
              <FaStar color="#F2C94C" />
              <FaStar color="#F2C94C" />
              <FaStar />
            </div>
          </div>
        </section>
        <Rating.Advanced className="mb-2" percentFilled={70}>
          <div class="flex gap-1 text-orange-300">
            <FaStar color="#F2C94C" />
            <FaStar color="#F2C94C" />
            <FaStar color="#F2C94C" />
            <FaStar color="#F2C94C" />
            <FaStar />
          </div>
        </Rating.Advanced>

        <Rating.Advanced className="mb-2" percentFilled={50}>
          <div class="flex gap-1 text-orange-300">
            <FaStar color="#F2C94C" />
            <FaStar color="#F2C94C" />
            <FaStar color="#000" />
            <FaStar color="#000" />
            <FaStar color="#000" />
          </div>
        </Rating.Advanced>
        <Rating.Advanced className="mb-2" percentFilled={30}>
          <div class="flex gap-1 text-orange-300">
            <FaStar color="#F2C94C" />
            <FaStar color="#000" />
            <FaStar color="#000" />
            <FaStar color="#000" />
            <FaStar color="#000" />
          </div>
        </Rating.Advanced>
      </div>
      <ReviewCard />
      <ReviewCard />
      <ReviewCard />
    </div>
  );
};

export default Reviews;
