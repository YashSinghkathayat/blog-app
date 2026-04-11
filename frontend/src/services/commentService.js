import axiosInstance from './axiosInstance';

const commentService = {
  getCommentsByPost: async (postId) => {
    const response = await axiosInstance.get(`/posts/${postId}/comments`);
    return response.data;
  },

  createComment: async (postId, userId, content) => {
    const response = await axiosInstance.post(
      `/posts/${postId}/user/${userId}/comments`,
      { content }
    );
    return response.data;
  },

  deleteComment: async (commentId) => {
    const response = await axiosInstance.delete(`/comments/${commentId}`);
    return response.data;
  },
};

export default commentService;
