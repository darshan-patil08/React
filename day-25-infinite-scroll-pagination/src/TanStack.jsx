import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { getAllProducts } from "./config/api"
import ProductCard from "./components/ProductCard"
import { useState } from "react"
import { Opacity } from "lucide-react"

const Infinite = () => {
let limit = 10
let [Page, setPage] = useState(0)
        let {data,isPending,isError,isPlaceholderData} = useQuery({
            queryKey: ['products',Page],
            queryFn: ()=> getAllProducts(limit,Page * limit),
            placeholderData: keepPreviousData,  
        })
        
        if(isPending) return <p>Loading...</p>
        if(isError) return <p>Error fetching products</p>

        console.log(data)
let totalPage = Math.ceil(data?.total / limit)

 return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
      {isPending ? (
        <p >Loading products...</p>
      ) : isError ? (
        <p role="alert">{isError}</p>
      ) : (
        <div className="grid p-4 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        style={{opacity: isPlaceholderData ? 0.3 : 1}}>
          {data?.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              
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
<h1>TanStack</h1>
    </div>
  )
}

export default TanStack
