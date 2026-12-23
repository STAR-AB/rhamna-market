import styles from "./CartSidebar.module.css";

function CartSidebar({ items, total, onRemoveFromCart, onClose }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2>Panier</h2>
        <button type="button" className={styles.btn} onClick={onClose}>
          Fermer
        </button>
      </div>

      {items.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id} className={styles.item}>
              <div>
                <strong>{item.name}</strong>
                <p>Prix : {item.price} MAD</p>
                <p>Quantité : {item.quantity}</p>
              </div>
              <button
                type="button"
                className={styles.btn}
                onClick={() => onRemoveFromCart(item.id)}
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className={styles.total}>Total : {total} MAD</p>
    </aside>
  );
}

export default CartSidebar;