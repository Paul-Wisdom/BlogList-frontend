import axios from 'axios'
const baseUrl = '/api/blogs'
let token = null;

const setToken = (jwt) => {
  token = jwt;
}

const getToken = () => {
  return token
}

const getAll = async () => {
  return axios.get(baseUrl, {headers:{Authorization: `Bearer ${token}`}}).then(res => res.data)
  // return request.then(response => response.data)
}

const likeBlog = ({blogId, likes}) => {
  
  return axios.put(`${baseUrl}/${blogId}`, {likes}, {headers:{Authorization: `Bearer ${token}`}})
}

const deleteBlog = (blogId) => {
  return axios.delete(`${baseUrl}/${blogId}`, {headers:{Authorization: `Bearer ${token}`}})
}

const createBlog = async (blogData) => {
  return axios.post(baseUrl, blogData, {headers:{Authorization: `Bearer ${token}`}}).then(res => res.data)
}

const createComment = async({blogId, comment}) => {
  return axios.put(`${baseUrl}/comment/${blogId}`, {comment}, {headers:{Authorization: `Bearer ${token}`}}).then(res => res.data)
}
export default { getAll, createBlog, likeBlog, deleteBlog, setToken, getToken, createComment }