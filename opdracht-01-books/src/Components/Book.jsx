import { useState } from 'react'; // Haalt useState op uit React

const Book = (props) => { // Ontvangt de boekgegevens via props
  const [timesRead, setTimesRead] = useState(0); // Teller voor hoe vaak gelezen
  const [liked, setLiked] = useState(false); // Onthoudt of het boek favoriet is (begint op false)

  const incrementReadCount = () => { // Verhoogt de leesteller
    setTimesRead(timesRead + 1); // Telt er 1 bij op
  };

  const toggleLike = () => { // Draait de favoriet-status om
    setLiked(!liked); // Zet true naar false, en false naar true
  };

  return (
    <div className="book-card">
      <img src={props.image} alt={props.title} />
      <h2>{props.title}</h2>
      <p>{props.author}</p>
      <p><strong>Categorie:</strong> {props.category}</p>

      <button onClick={incrementReadCount}>
        Keer gelezen: {timesRead}
      </button>

      <div className="favorite-section">
        <button onClick={toggleLike}> {/* Roept toggleLike aan bij klikken */}
          {liked ? '❤️' : '🤍'} {/* Rood hartje bij true, wit hartje bij false */}
        </button>

        {liked && <p>Toegevoegd aan favorieten</p>} {/* Toont tekst alleen als liked true is */}
      </div>
    </div>
  );
};

export default Book; // Maakt Book bruikbaar in BookList.jsx