import React, { useState, useEffect, useRef } from "react";

const CountDown = ({ seconds }) => {
  const [timeRemaining, setTimeRemaining] = useState(seconds);
  const timeId = useRef();

  useEffect(() => {
    // Clear the previous interval when the seconds prop changes
    clearInterval(timeId.current);

    // Set a new interval with the updated seconds prop
    timeId.current = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime > 0) {
          return prevTime - 1;
        } else {
          clearInterval(timeId.current); // Clear interval when countdown reaches zero
          return 0;
        }
      });
    }, 1000);

    // Clean up the interval when the component unmounts or when the seconds prop changes
    return () => clearInterval(timeId.current);
  }, [seconds]); // Add seconds as a dependency to trigger the effect when it changes

  useEffect(() => {
    // Update the time remaining when the component mounts
    setTimeRemaining(seconds);

    // Clean up the interval when the component unmounts
    return () => clearInterval(timeId.current);
  }, [seconds]);

  function formatTime(seconds) {
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    const formattedDays = days.toString().padStart(2, "0");
    const formattedHours = hours.toString().padStart(2, "0");
    const formattedMinutes = minutes.toString().padStart(2, "0");
    const formattedSeconds = remainingSeconds.toString().padStart(2, "0");

    return `${formattedDays}:${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }

  return <p>{formatTime(timeRemaining)}</p>;
};

export default CountDown;
