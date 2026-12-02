import React, { useEffect, useState } from 'react'; // Importeert React en Hooks

const Clock = () => {
  const [currentTime, setCurrentTime] = useState(new Date()); // Bewaart de huidige tijd

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date()); // Werkt de tijd bij
    }, 1000); // Elke seconde

    return () => clearInterval(intervalId); // Stopt de timer
  }, []); // Een keer bij het laden

  return (
    <p>{currentTime.toLocaleTimeString()}</p> // Toont de tijd
  );
};

export default Clock; // Maakt Clock beschikbaar
