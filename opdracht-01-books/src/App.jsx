import './App.css';
import Layout from './Components/Layout';
import Header from './Components/header';
import BookList from './Components/BookList';

function App() {
  return (
    <Layout>
      <Header />
      <h1>Top 3 Bestsellers</h1>
      <BookList />
    </Layout>
  );
}

export default App;