function SearchFilterBar({
  categories,
  searchTerm, onSearchChange,
  selectedCategory, onCategoryChange,
  onlyAvailable, onToggleAvailable,
  onlyFavorites, onToggleFavorites,
  onResetFilters,
}) {
  return (
    <div className="filters-bar">
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              backgroundColor: selectedCategory === cat ? "#b5541c" : "#eee",
              color: selectedCategory === cat ? "white" : "black",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <label>
        <input type="checkbox" checked={onlyAvailable} onChange={onToggleAvailable} />
        En stock uniquement
      </label>
      <label>
        <input type="checkbox" checked={onlyFavorites} onChange={onToggleFavorites} />
        Favoris uniquement
      </label>

      <button onClick={onResetFilters}>Réinitialiser</button>
    </div>
  );
}

export default SearchFilterBar;
