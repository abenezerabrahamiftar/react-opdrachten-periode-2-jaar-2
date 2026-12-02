import React, { useEffect, useState } from 'react';

const PageTimer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds(seconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    document.title = `Je bent er al ${seconds} seconden!`;
  }, [seconds]);

  return (
    <p>Je bent al {seconds} seconden op deze pagina.</p>
  );
};

export default PageTimer;