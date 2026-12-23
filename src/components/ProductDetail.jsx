import styles from "./ProductDetail.module.css";

function ProductDetail({ product, isFavorite, onToggleFavorite, onClose }) {
  if (!product) {
    return <p className={styles.empty}>Sélectionnez un produit pour voir les détails.</p>;
  }

  let stockStyle = {};
  let stockText = "";
  if (product.stock === 0) {
    stockStyle = { backgroundColor: "red", color: "white" };
    stockText = "Rupture";
  } else if (product.stock <= 5) {
    stockStyle = { backgroundColor: "orange", color: "white" };
    stockText = "Stock limité";
  } else {
    stockStyle = { backgroundColor: "green", color: "white" };
    stockText = "En stock";
  }

  return (
    <div className={styles.detail}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><b>Catégorie :</b> {product.category}</p>
      <p><b>Origine :</b> {product.origin}</p>
      <p><b>Note :</b> ⭐ {product.rating} / 5</p>
      <p><b>Prix :</b> {product.price} MAD</p>
      <span style={stockStyle}>{stockText} - {product.stock} en stock</span>
      <br /><br />
      <button onClick={() => onToggleFavorite(product.id)}>
        {isFavorite ? "❤️ Retirer des favoris" : "🤍 Ajouter aux favoris"}
      </button>
      <button onClick={onClose}>Fermer</button>
    </div>
  );
}

export default ProductDetail;