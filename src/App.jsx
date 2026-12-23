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

  // ===== 1. The cart items =====
  // "cart" only remembers the id and the quantity, like { id: 1, quantity: 2 }.
  // Here we build a new list with the name and the price too.
  const cartItems = [] // start with an empty list

  for (const item of cart) { // go through each item in the cart, one by one
    // find the full product that has the same id
    const product = products.find((p) => p.id === item.id)

    // add a new object to the list, with everything we need to show
    cartItems.push({
      id: item.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
    })
  }

  // ===== 2. The counter and the total =====
  let cartCount = 0 // how many items, starts at 0
  let cartTotal = 0 // the total price, starts at 0

  for (const item of cartItems) { // go through each item
    cartCount = cartCount + item.quantity // add its quantity to the counter
    cartTotal = cartTotal + item.price * item.quantity // add price × quantity to the total
  }

  // ===== 3. Add a product to the cart =====
  // This runs when the user clicks "Acheter".
  function handleAddToCart(productId) {
    // find the product the user clicked on
    const product = products.find((p) => p.id === productId)

    // if there is no stock, stop here and do nothing
    if (product.stock === 0) {
      return
    }

    const newCart = [] // the new cart we are going to build
    let found = false // becomes true if the product is already in the cart

    for (const item of cart) { // go through each item in the old cart
      if (item.id === productId) { // this is the product the user clicked
        found = true

        if (item.quantity < product.stock) {
          // still some stock: add 1 to the quantity
          newCart.push({ id: item.id, quantity: item.quantity + 1 })
        } else {
          // no more stock: keep the same quantity
          newCart.push(item)
        }
      } else {
        // another product: copy it without changes
        newCart.push(item)
      }
    }

    // the product was not in the cart yet: add it with quantity 1
    if (!found) {
      newCart.push({ id: productId, quantity: 1 })
    }

    // save the new cart, and React updates the page
    setCart(newCart)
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