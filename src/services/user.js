import axios from 'axios'
import blogService from './blogs'

const baseUrl = '/api/users'
const loginUrl = '/api/login'


const login = async (userData) => {
    return axios.post(loginUrl, userData)
}

const getAllUsers = async () => {
    const token = blogService.getToken()
    if(token){
        return axios.get(baseUrl, {headers:{Authorization: `Bearer ${token}`}}).then(res => res.data)
    }
}
export default {login, getAllUsers}