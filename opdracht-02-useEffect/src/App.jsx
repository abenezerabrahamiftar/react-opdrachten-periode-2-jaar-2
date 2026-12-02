import PageTimer from './Components/PageTimer'; // Importeert PageTimer
import Clock from './Components/Clock'; // Importeert Clock
import './App.css';

function App() {
  return (
    <>
      <Clock /> {/* Toont de klok */}
      <PageTimer /> {/* Toont de timer */}
    </>
  );
}

export default App;
