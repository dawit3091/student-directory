function SearchBar({ search, onSearchChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by name or course..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}

export default SearchBar;