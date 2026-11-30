import BookList from '../Components/BookList'; // Haalt de hele lijst op

const Home = () => {
  return (
    <>
      <h1>Top 3 Bestsellers</h1>
      <BookList /> {/* Laadt alle 3 boeken + zoekbalk + filter */}
    </>
  );
};

export default Home;
