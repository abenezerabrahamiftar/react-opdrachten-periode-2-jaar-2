import { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import Movie from './Components/movie.jsx';

function App() {

  const [number, setNumber] = useState(10)

 

  function changeNumber(){
setNumber(number + 1)


  }


  return (
    <>
     
      <h1>hello world</h1>

<h2>het getal is: {nummer}</h2>
<button onClick={changeNumber}>click</button>

      <Movie title ="spiderman" author="marvel"/>
    </>
  );
}

export default App;