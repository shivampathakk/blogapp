import { api } from './client';

export async function fetchAllPosts() {
  // json-server supports sorting via _sort and _order
  return api.get('/posts?_sort=createdAt&_order=desc');
}

export async function fetchPostsByUser(userId) {
  return api.get(`/posts?userId=${userId}&_sort=createdAt&_order=desc`);
}

export async function createPost(post) {
  return api.post('/posts', post);
}

export async function updatePost(postId, payload) {
  return api.patch(`/posts/${postId}`, payload);
}

export async function deletePost(postId) {
  return api.del(`/posts/${postId}`);
}

export async function getPost(postId) {
  return api.get(`/posts/${postId}`);
}
