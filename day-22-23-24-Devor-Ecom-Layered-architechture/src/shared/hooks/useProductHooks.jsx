import { useQuery } from "@tanstack/react-query"
import { getAllProducts, getProductCategories, getProductsByCategory } from "../api/productApis"
import { useEffect, useState } from "react";



export const useAllProducts = () => {
    const [search, setSearch] = useState('');
    const [debounceSearch, setDebounceSearch] = useState('');

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebounceSearch(search.trim());
        }, 500);

        return () => {
            clearTimeout(timeout);
        };
    }, [search]);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['products', debounceSearch],
        queryFn: () => getAllProducts(debounceSearch),
    });

    return { data, isLoading, isError, search, setSearch };
}


export const useAllCategories = () => {
    return useQuery({
        queryKey: ['AllCategories'],
        queryFn: getProductCategories,
    });
}


export const useProductByCategory = () => {
    const [category, setCategory] = useState('');

    const { data, isLoading, isError } = useQuery({
        queryKey: ['ProductsByCategory', category],
        queryFn: () => getProductsByCategory(category),
        enabled: Boolean(category),
    });

    return {
        category,
        setCategory,
        data,
        isLoading,
        isError,
    };
}