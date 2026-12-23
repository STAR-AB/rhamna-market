import styles from "./ProductCard.module.css";

function getStockBadge(stock) {
  if (stock === 0) {
    return {
      label: "Rupture",
      style: { backgroundColor: "#fee2e2", color: "#991b1b" },
    };
  }
  if (stock <= 5) {
    return {
      label: `Stock limité (${stock})`,
      style: { backgroundColor: "#fef3c7", color: "#92400e" },
    };
  }
  return {
    label: `En stock (${stock})`,
    style: { backgroundColor: "#dcfce7", color: "#166534" },
  };
}

function ProductCard({
  product,
  isFavorite,
  isSelected,
  onSelectProduct,
  onToggleFavorite,
  onAddToCart,
}) {
  const stockBadge = getStockBadge(product.stock);

  return (
    <article
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
      onClick={() => onSelectProduct(product.id)}
    >
      <div className={styles.topRow}>
        <span className={styles.category}>{product.category}</span>
        <span className={styles.stockBadge} style={stockBadge.style}>
          {stockBadge.label}
        </span>
      </div>

      <h3 className={styles.title}>{product.name}</h3>

      <div className={styles.meta}>
        <span>Origine : {product.origin}</span>
        <span>★ {product.rating}</span>
      </div>

      <div className={styles.price}>{product.price} MAD</div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.btn}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product.id);
          }}
        >
          Voir détails
        </button>

        <button
          type="button"
          className={styles.btn}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          style={
            isFavorite
              ? {
                  backgroundColor: "#fef2f2",
                  color: "#b91c1c",
                  borderColor: "#fca5a5",
                }
              : { backgroundColor: "#ffffff", color: "#111827" }
          }
        >
          {isFavorite ? "★ Favori" : "☆ Favori"}
        </button>
      </div>

      <button
        type="button"
        className={styles.buyBtn}
        disabled={product.stock === 0}
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product.id);
        }}
      >
        Acheter
      </button>
    </article>
  );
}

export default ProductCard;