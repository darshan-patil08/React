import { axiosInstance } from "../../config/axiosInstance"




export const getAllProducts = async (search) => {
    
        const url = search ? `/products/search?q=${search}` : '/products?limit=100';


    const response = await axiosInstance.get(url);
    const products = response.data?.products;

    if (!Array.isArray(products)) {
        throw new Error("Invalid products response");
    }

    return products;
}


export const getProductCategories = async () => {

    try{
        let response = await axiosInstance.get('/products/categories')
        return response.data
    }catch(err){
        console.log("Error in getProductCategories",err)
    }   
}

export const getProductsByCategory = async (category) => {
     try{
        let response = await axiosInstance.get(`/products/category/${category}`)
        return response.data
    }catch(err){
        console.log("Error in getProductsByCategory",err)
    }   
}