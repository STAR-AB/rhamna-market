function Header({ totalProducts, visibleCount, favoritesCount, cartCount, onToggleCart }) {
  return (
    <header className="header">
      <div>
        <h1>RHAMNA MARKET</h1>
        <p>Produits du terroir, artisanat et matériel de bureau</p>
      </div>

      <div className="header-badges">
        <span className="badge">
          {visibleCount} / {totalProducts} produits affichés
        </span>
        <span className="badge badge-favorites">
          {favoritesCount} {favoritesCount > 1 ? 'favoris' : 'favori'}
        </span>
        <button
          type="button"
          className="badge"
          style={{ border: 'none', cursor: 'pointer', font: 'inherit' }}
          onClick={onToggleCart}
        >
          Panier : {cartCount}
        </button>
      </div>
    </header>
  )
}

export default Header