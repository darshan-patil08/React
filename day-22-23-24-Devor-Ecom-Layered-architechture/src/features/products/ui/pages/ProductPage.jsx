import { toast } from "react-toastify";
import { useAllProducts, useProductByCategory } from "../../../../shared/hooks/useProductHooks";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
// import ProductFilters from "../components/ProductFilters";

const ProductPages = () => {


    const { data: products = [], isLoading, isError, search, setSearch } = useAllProducts();

    const {
      data: productsByCategory,
      category,
      setCategory,
      isLoading: isCategoryLoading,
      isError: isCategoryError,
    } = useProductByCategory();

  if (isLoading || (category && isCategoryLoading)) {
    return <div>Loading...</div>
  }
  if (isError || (category && isCategoryError)) {
    return <div role="alert">Unable to load products. Please try again later.</div>
  }

  const displayedProducts = category
    ? (productsByCategory?.products ?? [])
    : products;

   const handleAddToCart = (product) => {
    toast.info(`Added "${product.title}" to cart`);
  };
  return (

    <div className="flex flex-col gap-6">
          <Filters search={search} setSearch={setSearch} category={category} setCategory={setCategory} />
   <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {displayedProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
        />
      ))}
   </div>
</div>
  )
}

export default ProductPages