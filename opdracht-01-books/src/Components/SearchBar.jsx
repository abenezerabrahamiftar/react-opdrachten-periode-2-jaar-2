const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Zoek een boek op titel..."
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBar;