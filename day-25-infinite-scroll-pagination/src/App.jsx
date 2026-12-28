/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react"
import ProductCard from "./components/ProductCard"
import axios from "axios"

const App = () => {
 const [Page, setPage] = useState(0)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

 let limit = 10


 
const getAllProducts = async () => {
  try {
    const res = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${Page * limit}`)
    setProducts(res.data)
  } catch (error) {
    console.error("Error fetching products:", error)
    setError("Could not load products. Please try again.")
  } finally {
    setLoading(false)
  }
}

let totalPage = Math.ceil(products?.total / limit);
  console.log("Total pages:", totalPage);

  const  handleAddToCart = (product) => {
    console.log("Added to cart:", product)
  }
  useEffect(() => {
  
  getAllProducts()
  
  }, [Page])
  
  console.log(Page)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
        <div className="grid p-4 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products?.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button className="px-4 py-2 hover:*:scale-105 bg-blue-500 text-white rounded disabled:opacity-50 cursor-pointer transform transition duration-300 hover:scale-105 "
          disabled={Page === 0}
          onClick={() => setPage(Page - 1)}  
          >prev</button>



          <p>Page {Page + 1} / {totalPage}</p>

           
          <button className="px-4 py-2 hover:*:scale bg-blue-5 bg-blue-500 text-white rounded disabled:opacity-50 cursor-pointer transform transition duration-300 hover:scale-105 "
          disabled={Page >= totalPage - 1}
          onClick={() => setPage(Page + 1)}  
          >next</button>
        </div>

    </div>
  )
}


export default App