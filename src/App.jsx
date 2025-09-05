import { useState, useEffect } from 'react'

import {Blog, Blogs} from './components/Blog'
import BlogForm from './components/BlogForm'
import Message from './components/Message'

import blogService from './services/blogs'
import userService from './services/user'
import { useMessageDispatch } from './components/MessageContext'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useUser, useUserDispatch } from './components/UserContext'
import { Link, Route, Routes, useMatch } from 'react-router-dom'
import { User, Users } from './components/User'
// import User from './services/user'


const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('')

  const messageDispatch = useMessageDispatch()
  const userDispatch = useUserDispatch()

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const user = await userService.login({ username, password });
      console.log(user)
      userDispatch({ type: 'SAVE', payload: user.data })
      blogService.setToken(user.data.token);
      window.localStorage.setItem('user', JSON.stringify(user.data));
    }
    catch (error) {
      console.log(error);
      const errorMessage = error.response.data ? error.response.data : error.message
      console.log(errorMessage)
      messageDispatch({
        type: 'ERROR',
        payload: {
          msg: errorMessage
        }
      })
      setTimeout(() => {
        messageDispatch({ type: 'CLEAR' })
      }, 5000)
    }
  }

  return (
    <div>
      <Message />
      <form onSubmit={handleLogin}>
        <h2>log in to application</h2>
        <div>
          <label id='username'>username:</label>
          <input type='text' data-testid="username" name='username' id='username' value={username} onChange={(e) => setUsername(e.target.value)}></input>
        </div>
        <div>
          <label id='password'>password:</label>
          <input type="password" data-testid="password" name='password' id='password' value={password} onChange={(e) => setPassword(e.target.value)}></input>
        </div>
        <button type='submit'>login</button>
      </form>
    </div>
  )
}

const Togglable = ({ children, buttonLabel }) => {
  const [visible, setVisible] = useState(false)

  const hideWhenVisible = { display: visible ? 'none' : '' }
  const showWhenVisible = { display: visible ? '' : 'none' }

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  return (
    <div>
      <div style={hideWhenVisible}>
        <button onClick={toggleVisibility} >{buttonLabel}</button>
      </div>
      <div style={showWhenVisible}>
        {children}
        <button onClick={toggleVisibility}>cancel</button>
      </div>

    </div>
  )
}

const Home = ({ blogs }) => {
  console.log(blogs)
  return (
    <div>
      <Togglable buttonLabel={"create new"}>
        <BlogForm />
      </Togglable>
      <Blogs blogs={blogs.sort((a, b) => b.likes - a.likes)}/>
    </div>
  )
}

const Menu = () => {
  const style = {
    margin: 6,
    display: 'inline'
  }
  return (
    <>
      <div style={style}><Link to='/'>blogs</Link></div>
      <div style={style}><Link to='/users' >users</Link></div>
    </>
  )
}

const App = () => {
  // const [blogs, setBlogs] = useState([])
  const user = useUser()
  const userDispatch = useUserDispatch()


  const queryClient = useQueryClient()

  useEffect(() => {
    const userData = JSON.parse(window.localStorage.getItem("user"));
    console.log('userData', userData);
    if (userData) {
      userDispatch({ type: 'SAVE', payload: userData });
      blogService.setToken(userData.token);
    }
  }, [])

  const blogsQuery = useQuery({
    queryKey: ['blogs'],
    queryFn: blogService.getAll,
    retry: false
  })

  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: userService.getAllUsers,
    retry: false
  })

  const handleLogout = () => {
    userDispatch({ type: 'CLEAR' })
    window.localStorage.removeItem("user")
  }

  console.log(user)
  const blogsMatch = useMatch('/blogs/:blogId')
  let blog;
  if(blogsQuery.isSuccess){
    blog = blogsMatch ? blogsQuery.data.find(blog => blog.id === blogsMatch.params.blogId) : null
  }

  const usersMatch = useMatch('/users/:userId')
  let userData;
  if(usersQuery.isSuccess){
    userData = usersMatch ? usersQuery.data.find(userData => userData.user._id === usersMatch.params.userId) : null
    console.log(usersQuery.data, userData)
  }

  return (!user ? <LoginForm /> :
    <div>
      <h2>blogs</h2>
      <p>{user.name} logged in <button onClick={handleLogout}>logout</button></p>
      <Menu />
      <Message />
      {(blogsQuery.isLoading || usersQuery.isLoading) && <>loading...</>}
      {blogsQuery.isSuccess && usersQuery.isSuccess && 
      <Routes>
        <Route path='/' element={<Home blogs={blogsQuery.data} />}/>
        <Route path='/users' element ={<Users usersData={usersQuery.data}/>} />
        <Route path='/users/:userId' element ={<User userData={userData} />} />
        <Route path='/blogs/:blogId' element ={<Blog blog={blog} />} />
      </Routes>
      }

    </div>
  )
}

export default App