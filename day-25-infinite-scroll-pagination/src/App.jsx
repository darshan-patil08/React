/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react"
import ProductCard from "./components/ProductCard"

const App = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [Page, setPage] = useState(0)
  
const getAllProducts = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products")
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`)
    }
    const data = await response.json()
    setProducts(data.products)
  } catch (error) {
    console.error("Error fetching products:", error)
    setError("Could not load products. Please try again.")
  } finally {
    setLoading(false)
  }
}

  const  handleAddToCart = (product) => {
    console.log("Added to cart:", product)
  }
  useEffect(() => {
  
  getAllProducts()
  
  }, [])
  

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
        <div className="grid p-4 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50 cursor-pointer transform transition duration-300 hover:scale-105"
          
          disabled={Page === 0}
            setPage={() => setPage(Page - 1)}
          >prev</button>
          <p>{Page}</p>
          <button className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50 cursor-pointer "
          disabled={Page === products.length - 1}
            setPage={() => setPage(Page + 1)}
          >next</button>
        </div>

    </div>
  )
}


export default App