import { useState } from 'react'
import { products } from './data/products.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SearchFilterBar from './components/SearchFilterBar.jsx'
import ProductList from './components/ProductList.jsx'
import ProductDetail from './components/ProductDetail.jsx'
import CartSidebar from './components/CartSidebar.jsx'
// À activer quand la Pull Request du membre est fusionnée :
// import SearchFilterBar from './components/SearchFilterBar.jsx'
// import ProductDetail from './components/ProductDetail.jsx'

// 'Tous' + les catégories des produits, sans doublons
const categories = ['Tous', ...new Set(products.map((product) => product.category))]

function App() {
  // Les états : ce que l'utilisateur a choisi
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([]) // ex : [{ id: 1, quantity: 2 }]
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Le filtre : on garde un produit seulement si les 4 conditions sont vraies
  const visibleProducts = products.filter((product) => {
    const search = searchTerm.trim().toLowerCase()

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.origin.toLowerCase().includes(search)

    const matchesCategory =
      selectedCategory === 'Tous' || product.category === selectedCategory

    const matchesStock = !onlyAvailable || product.stock > 0

    const matchesFavorites = !onlyFavorites || favorites.includes(product.id)

    return matchesSearch && matchesCategory && matchesStock && matchesFavorites
  })

  // Les articles du panier avec toutes les infos du produit
  const cartItems = cart.map((item) => ({
    ...products.find((p) => p.id === item.id),
    quantity: item.quantity,
  }))
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Ajoute le produit au panier, sans dépasser le stock
  function handleAddToCart(productId) {
    const product = products.find((p) => p.id === productId)
    if (!product || product.stock === 0) return

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === productId)
      if (!existing) return [...prevCart, { id: productId, quantity: 1 }]

      return prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
          : item
      )
    })
  }

  // Retire le produit du panier (toute la ligne)
  function handleRemoveFromCart(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  // Ajoute le produit aux favoris, ou le retire s'il y est déjà
  function handleToggleFavorite(productId) {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter((id) => id !== productId))
    } else {
      setFavorites([...favorites, productId])
    }
  }

  // Remet tous les filtres à zéro (les favoris restent)
  function handleResetFilters() {
    setSearchTerm('')
    setSelectedCategory('Tous')
    setOnlyAvailable(false)
    setOnlyFavorites(false)
  }

  return (
    <div className="app">
      <Header
        totalProducts={products.length}
        visibleCount={visibleProducts.length}
        favoritesCount={favorites.length}
        cartCount={cartCount}
        onToggleCart={() => setIsCartOpen(!isCartOpen)}
      />

 {/* membere 2 ====> */}     
      <SearchFilterBar
        categories={categories}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onlyAvailable={onlyAvailable}
        onToggleAvailable={() => setOnlyAvailable(!onlyAvailable)}
        onlyFavorites={onlyFavorites}
        onToggleFavorites={() => setOnlyFavorites(!onlyFavorites)}
        onResetFilters={handleResetFilters}
      />
  {/* =======================================>*/}
     

      <main className="catalog-layout">
        <ProductList
          products={visibleProducts}
          favorites={favorites}
          selectedProductId={selectedProduct ? selectedProduct.id : null}
          onSelectProduct={(id) => setSelectedProduct(products.find((p) => p.id === id))}
          onToggleFavorite={handleToggleFavorite}
          onResetFilters={handleResetFilters}
          onAddToCart={handleAddToCart}
        />

        
        <ProductDetail
          product={selectedProduct}
          isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setSelectedProduct(null)}
        />
        
      </main>

      {isCartOpen && (
        <CartSidebar
          items={cartItems}
          total={cartTotal}
          onRemoveFromCart={handleRemoveFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <Footer totalCount={products.length} />
    </div>
  )
}

export default App