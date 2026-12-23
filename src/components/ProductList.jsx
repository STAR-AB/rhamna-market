import ProductCard from "./ProductCard";

function ProductList({
  products,
  favorites,
  selectedProductId,
  onSelectProduct,
  onToggleFavorite,
  onResetFilters,
  onAddToCart,
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>Aucun produit ne correspond à votre recherche.</p>
        <button type="button" className="reset-btn" onClick={onResetFilters}>
          Réinitialiser les filtres
        </button>
      </div>
    );
  }

  return (
    <section className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          isSelected={selectedProductId === product.id}
          onSelectProduct={onSelectProduct}
          onToggleFavorite={onToggleFavorite}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}

export default ProductList;