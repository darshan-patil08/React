import { useQuery } from "@tanstack/react-query"
import { getAllProducts, getProductCategories, getProductsByCategory } from "../api/productApis"
import { useEffect, useState } from "react";



export const useAllProducts = () =>{

        const [search, setSearch] = useState('');
        const [debounceSearch, setDebounceSearch] = useState(null)


//debounce search

useEffect(() => {
  let timeout = setTimeout(() => {
    setDebounceSearch(search);
  }, 750);

  return () => {
    clearTimeout(timeout);
  }
}, [search])



    let {data,isLoading,isError} = useQuery(
        {queryKey: ['products', debounceSearch],
         queryFn: () => getAllProducts(debounceSearch)
        }
    );
    return {data,isLoading,isError, search, setSearch}
}


export const useAllCategories = () =>{
return useQuery({
        queryKey: ['AllCategories'],
            queryFn: getProductCategories
 } );
}


export const useProductByCategory = ()=>{

    const [category, setCategory] = useState(null)

    console.log("ye category hai bhaijaan ",category)

    let {data}= useQuery({
        queryKey: ['ProductsByCategory', category],
            queryFn: () => getProductsByCategory(category)
 } );
    return {
        category,
        setCategory,
        data
   }
}