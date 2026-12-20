import { axiosInstance } from "../../config/axiosInstance"




export const getAllProducts = async (search = "") => {
    const trimmedSearch = search?.trim();
    const response = trimmedSearch
        ? await axiosInstance.get("/products/search", { params: { q: trimmedSearch } })
        : await axiosInstance.get("/products", { params: { limit: 100 } });

    const products = response.data?.products;

    if (!Array.isArray(products)) {
        throw new Error("Invalid products response");
    }

    return products;
}


export const getProductCategories = async () => {
    const response = await axiosInstance.get('/products/categories');

    if (!Array.isArray(response.data)) {
        throw new Error("Invalid categories response");
    }

    return response.data;
}

export const getProductsByCategory = async (category) => {
    const response = await axiosInstance.get(`/products/category/${encodeURIComponent(category)}`);

    if (!Array.isArray(response.data?.products)) {
        throw new Error("Invalid category products response");
    }

    return response.data;
}