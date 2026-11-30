import { useState } from 'react'; // Haalt useState op
import Book from './Book'; // Haalt Book-kaartje op
import BookCounter from './BookCounter'; // Haalt teller op
import SearchBar from './SearchBar'; // Haalt zoekbalk op

const BookList = () => {
  const [books, setBooks] = useState([ // Lijst met alle 3 boeken + categorie
    { title: "Harry Potter and the Sorcerer's Stone", author: 'J.K. Rowling', image: '/images/book-1.png', category: 'Fantasy' },
    { title: 'Fantasia VI', author: 'Geronimo Stilton', image: '/images/book-2.png', category: 'Avontuur' },
    { title: 'The Hunger Games', author: 'Suzanne Collins', image: '/images/book-3.png', category: 'Sciencefiction' },
  ]);

  const categories = ['Alle', 'Fantasy', 'Avontuur', 'Sciencefiction', 'Thriller', 'Romance']; // Dropdown opties
  const [searchInput, setSearchInput] = useState(''); // Onthoudt zoektekst
  const [selectedCategory, setSelectedCategory] = useState('Alle'); // Onthoudt gekozen categorie

  const searchHandler = (e) => setSearchInput(e.target.value); // Update zoektekst
  const filterHandler = (e) => setSelectedCategory(e.target.value); // Update categorie

  const filteredBooks = books.filter((book) => { // Filtert op titel én categorie
    const matchesSearch = book.title.toLowerCase().includes(searchInput.toLowerCase());
    const matchesCategory = selectedCategory === 'Alle' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SearchBar value={searchInput} onChange={searchHandler} />

      <div className="filter-section">
        <select value={selectedCategory} onChange={filterHandler}>
          {categories.map((category, index) => (
            <option key={index} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <BookCounter count={filteredBooks.length} />

      <div className="book-list">
        {filteredBooks.map((book, index) => (
          <Book
            key={index}
            title={book.title} // Stuurt titel door
            author={book.author} // Stuurt schrijver door
            image={book.image} // Stuurt plaatje door
            category={book.category} // Stuurt categorie door
          />
        ))}
      </div>
    </>
  );
};

export default BookList;