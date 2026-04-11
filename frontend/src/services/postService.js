import axiosInstance from './axiosInstance';

const postService = {
  getAllPosts: async () => {
    const response = await axiosInstance.get('/posts');
    return response.data;
  },

  getPostById: async (postId) => {
    const response = await axiosInstance.get(`/posts/${postId}`);
    return response.data;
  },

  getPostsByUser: async (userId) => {
    const response = await axiosInstance.get(`/user/${userId}/posts`);
    return response.data;
  },

  getPostsByCategory: async (categoryId) => {
    const response = await axiosInstance.get(`/category/${categoryId}/posts`);
    return response.data;
  },

  createPost: async (postDto, userId, categoryId) => {
    const response = await axiosInstance.post(
      `/user/${userId}/category/${categoryId}/posts`,
      postDto
    );
    return response.data;
  },

  updatePost: async (postDto, postId) => {
    const response = await axiosInstance.put(`/posts/${postId}`, postDto);
    return response.data;
  },

  deletePost: async (postId) => {
    const response = await axiosInstance.delete(`/posts/${postId}`);
    return response.data;
  },
};

export default postService;
