import DayQuote from './Components/DayQuote';
import WelcomeMessage from './Components/WelcomeMessage';
import PageTimer from './Components/PageTimer'; // Importeert PageTimer
import Clock from './Components/Clock'; // Importeert Clock
import './App.css';

function App() {
  return (
    <>
     <Clock /> {/* Toont de klok */}
     <PageTimer /> {/* Toont de timer */}
     <WelcomeMessage /> {/* Toont de welcome message */}
     <DayQuote /> {/* Toont de quote van vandaag */}
    </>
  );
}

export default App;
