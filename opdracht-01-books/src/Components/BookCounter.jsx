const BookCounter = ({ count }) => { // Ontvangt het aantal boeken via de prop { count }
  return (
    <h2>Totaal aantal boeken in de lijst: {count}</h2> // Toont de tekst met het getal erachter
  );
};

export default BookCounter; // Maakt BookCounter bruikbaar in BookList.jsx