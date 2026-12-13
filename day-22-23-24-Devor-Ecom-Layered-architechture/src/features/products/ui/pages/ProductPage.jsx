import { toast } from "react-toastify";
import { useAllProducts, useProductByCategory } from "../../../../shared/hooks/useProductHooks";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
// import ProductFilters from "../components/ProductFilters";

const ProductPages = () => {


    const { data: products, isLoading, isError, search, setSearch } = useAllProducts();

        let {data : productsByCategory,
          category,
          setCategory
        } = useProductByCategory();

    console.log("filter select karne ke baad vala log array",productsByCategory)

  if(isLoading){
    return <div>Loading...</div>  
  }
  if(isError){
    return <div role="alert">Unable to load products. Please try again later.</div>
  }
   const handleAddToCart = (product) => {
   toast.info("Added to cart:", product);
  };
  return (

    <div className="flex flex-col gap-6">
          <Filters search={search} setSearch={setSearch} category={category} setCategory={setCategory} />
   <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    
      {
        productsByCategory?.products.length? 
          productsByCategory?.products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))
         : 
       products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
             onAddToCart={handleAddToCart}
        />
      ))
        
      }
</div>
</div>
      
    
  )
}

export default ProductPages