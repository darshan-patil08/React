import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllProducts } from "../config/api";
import ProductCard from "./ProductCard";


const Infinite = () => {
    let limit = 50;

    let {data,isPending,fetchNextPage, hasNextPage, isFetchingNextPage} = useInfiniteQuery({
        queryKey: ['products'],
        queryFn: ({pageParam})=> getAllProducts(limit,pageParam),
        initialPageParam:0,
        getNextPageParam: (lastPage, allPages) => {
            let loadedData = allPages.length * limit;
            if(loadedData <= lastPage.total) {
                return loadedData;
            }
            return undefined;    
        },
    });
    if(isPending) return <p>Loading...</p>
    console.log(data)

    let allProducts= data?.pages?.flatMap((page) => page.products) || [];

    return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
    
        <div className="grid p-4 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
          ))}
        </div>
       {hasNextPage && (
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4" style={{cursor: isFetchingNextPage ? 'not-allowed' : 'pointer'}} disabled={isPending || !hasNextPage} onClick={()=>fetchNextPage()}>{isFetchingNextPage ? 'Loading...' : 'Load More'}</button>
       )}
    </div>
  )
}

export default Infinite
