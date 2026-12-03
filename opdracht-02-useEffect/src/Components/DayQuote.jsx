import React, { useState, useEffect } from 'react';

const quotes = [
  'Zondag: Rust is ook productiviteit.',
  'Maandag: Een nieuwe week, een nieuwe kans.',
  'Dinsdag: Kleine stappen leiden tot grote resultaten.',
  'Woensdag: Halverwege, blijf doorgaan!',
  'Donderdag: Je bent verder dan je denkt.',
  'Vrijdag: Het weekend is bijna in zicht!',
  'Zaterdag: Geniet van je vrije tijd.',
];

const DayQuote = () => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const today = new Date().getDay();
    const todayQuote = quotes[5];

    setQuote(todayQuote);
  }, []);

  return (
    <p>{quote}</p>
  );
};

export default DayQuote;