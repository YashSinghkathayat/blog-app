import axiosInstance from './axiosInstance';

const categoryService = {
  getAllCategories: async () => {
    const response = await axiosInstance.get('/categories/');
    return response.data;
  },

  getCategoryById: async (id) => {
    const response = await axiosInstance.get(`/categories/${id}`);
    return response.data;
  },

  createCategory: async (dto) => {
    const response = await axiosInstance.post('/categories/', dto);
    return response.data;
  },
};

export default categoryService;
