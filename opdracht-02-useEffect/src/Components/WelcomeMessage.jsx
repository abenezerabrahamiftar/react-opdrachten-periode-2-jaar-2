import React, { useState, useEffect } from 'react'; // Importeert React en hooks

const WelcomeMessage = () => { // Start van het component
  const [message, setMessage] = useState(''); // State voor de tekst

  useEffect(() => { // Draait 1x bij het laden
    const currentTime = new Date(); // Huidige datum/tijd
    const hours = currentTime.getHours(); // Huidige uur (0-23)

    let newMessage = ''; // Tijdelijke lege tekst

    if (hours < 12) { // Voor 12:00
      newMessage = 'Goedemorgen';
    } else if (hours < 18) { // Voor 18:00
      newMessage = 'Goedemiddag';
    } else { // Na 18:00
      newMessage = 'Goedenavond';
    }

    setMessage(newMessage); // Slaat de tekst op
  }, []); // Alleen uitvoeren bij start

  return ( // Wat op het scherm komt
    <p>{message}</p> // Toont het bericht
  );
};

export default WelcomeMessage; // Exporteert het component