import { useState } from 'react'
import { products } from './data/products.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SearchFilterBar from './components/SearchFilterBar.jsx'
// À activer quand la Pull Request du membre est fusionnée :
// import SearchFilterBar from './components/SearchFilterBar.jsx'
// import ProductList from './components/ProductList.jsx'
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
        {/* MEMBRE 3
        <ProductList
          products={visibleProducts}
          favorites={favorites}
          selectedProductId={selectedProduct ? selectedProduct.id : null}
          onSelectProduct={setSelectedProduct}
          onToggleFavorite={handleToggleFavorite}
          onResetFilters={handleResetFilters}
        />
        FIN MEMBRE 3 */}

        {/* Liste provisoire : à supprimer quand ProductList est prêt */}
        <ul>
          {visibleProducts.map((product) => (
            <li key={product.id}>
              {product.name}{' '}
              <button onClick={() => handleToggleFavorite(product.id)}>
                {favorites.includes(product.id) ? 'Retirer' : 'Favori'}
              </button>
            </li>
          ))}
        </ul>
        {/* Fin de la liste provisoire */}

        {/* MEMBRE 4
        <ProductDetail
          product={selectedProduct}
          isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setSelectedProduct(null)}
        />
        FIN MEMBRE 4 */}
      </main>

      <Footer totalCount={products.length} />
    </div>
  )
}

export default App
