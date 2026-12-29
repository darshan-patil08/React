import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const getAllProducts = async (limit,pageParam) => {
  const response = await api.get('/products',{
    params: {
      limit,
      skip: pageParam
    }
  });
  return response.data;
}